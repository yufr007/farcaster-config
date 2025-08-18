// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

/**
 * @title TipJar
 * @dev Smart contract for decentralized tipping on social media platforms
 * @notice Allows users to tip creators across any platform with Base tokens
 * @author Framed Agency - Base Onchain Summer Awards 2025
 */
contract TipJar is ReentrancyGuard, Ownable, Pausable {
    
    // Events
    event TipSent(
        address indexed tipper,
        address indexed recipient,
        uint256 amount,
        string platform,
        string contentId,
        string message,
        uint256 timestamp
    );
    
    event CreatorRegistered(
        address indexed creator,
        string platform,
        string handle,
        uint256 timestamp
    );
    
    event TipClaimed(
        address indexed creator,
        uint256 amount,
        uint256 timestamp
    );
    
    event PlatformFeePaid(
        uint256 amount,
        uint256 timestamp
    );

    // Structs
    struct Creator {
        string[] platforms;
        mapping(string => string) handles; // platform => handle
        uint256 totalTipsReceived;
        uint256 unclaimedTips;
        bool isRegistered;
        uint256 registrationTime;
    }
    
    struct Tip {
        address tipper;
        address recipient;
        uint256 amount;
        string platform;
        string contentId;
        string message;
        uint256 timestamp;
        bool claimed;
    }

    // State variables
    mapping(address => Creator) public creators;
    mapping(string => mapping(string => address)) public platformHandleToAddress; // platform => handle => address
    mapping(uint256 => Tip) public tips;
    
    uint256 public tipCounter;
    uint256 public platformFeePercent = 250; // 2.5% (250 basis points)
    uint256 public constant MAX_FEE_PERCENT = 1000; // 10% maximum
    uint256 public totalFeesCollected;
    
    address public feeRecipient;
    
    // Minimum tip amount (0.001 ETH)
    uint256 public minimumTipAmount = 0.001 ether;

    constructor(address _feeRecipient) Ownable(msg.sender) {
        feeRecipient = _feeRecipient;
        tipCounter = 0;
    }

    /**
     * @dev Register as a creator and link social media handles
     * @param platforms Array of platform names (e.g., ["twitter", "youtube"])
     * @param handles Array of handles corresponding to platforms
     */
    function registerCreator(
        string[] memory platforms,
        string[] memory handles
    ) external {
        require(platforms.length == handles.length, "Platforms and handles length mismatch");
        require(platforms.length > 0, "Must register at least one platform");
        
        Creator storage creator = creators[msg.sender];
        
        // Clear existing registrations if re-registering
        for (uint256 i = 0; i < creator.platforms.length; i++) {
            string memory platform = creator.platforms[i];
            string memory oldHandle = creator.handles[platform];
            delete platformHandleToAddress[platform][oldHandle];
        }
        
        // Register new platforms and handles
        delete creator.platforms;
        for (uint256 i = 0; i < platforms.length; i++) {
            string memory platform = platforms[i];
            string memory handle = handles[i];
            
            require(bytes(platform).length > 0, "Platform cannot be empty");
            require(bytes(handle).length > 0, "Handle cannot be empty");
            require(platformHandleToAddress[platform][handle] == address(0), "Handle already registered");
            
            creator.platforms.push(platform);
            creator.handles[platform] = handle;
            platformHandleToAddress[platform][handle] = msg.sender;
            
            emit CreatorRegistered(msg.sender, platform, handle, block.timestamp);
        }
        
        if (!creator.isRegistered) {
            creator.isRegistered = true;
            creator.registrationTime = block.timestamp;
        }
    }

    /**
     * @dev Send a tip to a creator
     * @param platform The platform where the content exists
     * @param handle The creator's handle on that platform
     * @param contentId The ID of the content being tipped
     * @param message Optional message with the tip
     */
    function sendTip(
        string memory platform,
        string memory handle,
        string memory contentId,
        string memory message
    ) external payable nonReentrant whenNotPaused {
        require(msg.value >= minimumTipAmount, "Tip amount too small");
        require(bytes(platform).length > 0, "Platform cannot be empty");
        require(bytes(handle).length > 0, "Handle cannot be empty");
        
        address recipient = platformHandleToAddress[platform][handle];
        require(recipient != address(0), "Creator not registered");
        require(recipient != msg.sender, "Cannot tip yourself");
        
        uint256 tipAmount = msg.value;
        uint256 platformFee = (tipAmount * platformFeePercent) / 10000;
        uint256 creatorAmount = tipAmount - platformFee;
        
        // Update creator's unclaimed tips
        creators[recipient].unclaimedTips += creatorAmount;
        creators[recipient].totalTipsReceived += creatorAmount;
        
        // Track the tip
        tipCounter++;
        tips[tipCounter] = Tip({
            tipper: msg.sender,
            recipient: recipient,
            amount: creatorAmount,
            platform: platform,
            contentId: contentId,
            message: message,
            timestamp: block.timestamp,
            claimed: false
        });
        
        // Collect platform fee
        if (platformFee > 0) {
            totalFeesCollected += platformFee;
            payable(feeRecipient).transfer(platformFee);
            emit PlatformFeePaid(platformFee, block.timestamp);
        }
        
        emit TipSent(
            msg.sender,
            recipient,
            creatorAmount,
            platform,
            contentId,
            message,
            block.timestamp
        );
    }

    /**
     * @dev Claim all unclaimed tips
     */
    function claimTips() external nonReentrant {
        Creator storage creator = creators[msg.sender];
        require(creator.isRegistered, "Not a registered creator");
        require(creator.unclaimedTips > 0, "No tips to claim");
        
        uint256 amount = creator.unclaimedTips;
        creator.unclaimedTips = 0;
        
        payable(msg.sender).transfer(amount);
        
        emit TipClaimed(msg.sender, amount, block.timestamp);
    }

    /**
     * @dev Get creator information
     * @param creatorAddress The address of the creator
     */
    function getCreator(address creatorAddress) external view returns (
        string[] memory platforms,
        uint256 totalTipsReceived,
        uint256 unclaimedTips,
        bool isRegistered,
        uint256 registrationTime
    ) {
        Creator storage creator = creators[creatorAddress];
        return (
            creator.platforms,
            creator.totalTipsReceived,
            creator.unclaimedTips,
            creator.isRegistered,
            creator.registrationTime
        );
    }

    /**
     * @dev Get creator's handle for a specific platform
     */
    function getCreatorHandle(address creatorAddress, string memory platform) external view returns (string memory) {
        return creators[creatorAddress].handles[platform];
    }

    /**
     * @dev Get tip information
     */
    function getTip(uint256 tipId) external view returns (Tip memory) {
        return tips[tipId];
    }

    /**
     * @dev Get latest tips (for feed/analytics)
     */
    function getLatestTips(uint256 count) external view returns (Tip[] memory) {
        require(count > 0 && count <= 100, "Invalid count");
        
        uint256 startIndex = tipCounter > count ? tipCounter - count + 1 : 1;
        uint256 actualCount = tipCounter >= count ? count : tipCounter;
        
        Tip[] memory latestTips = new Tip[](actualCount);
        
        for (uint256 i = 0; i < actualCount; i++) {
            latestTips[i] = tips[startIndex + i];
        }
        
        return latestTips;
    }

    // Admin functions
    function setPlatformFee(uint256 _feePercent) external onlyOwner {
        require(_feePercent <= MAX_FEE_PERCENT, "Fee too high");
        platformFeePercent = _feePercent;
    }

    function setFeeRecipient(address _feeRecipient) external onlyOwner {
        require(_feeRecipient != address(0), "Invalid address");
        feeRecipient = _feeRecipient;
    }

    function setMinimumTipAmount(uint256 _amount) external onlyOwner {
        minimumTipAmount = _amount;
    }

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }

    function emergencyWithdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }

    // View functions for analytics
    function getTotalTips() external view returns (uint256) {
        return tipCounter;
    }

    function getTotalFeesCollected() external view returns (uint256) {
        return totalFeesCollected;
    }

    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
