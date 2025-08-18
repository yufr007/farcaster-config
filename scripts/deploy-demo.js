/**
 * DEMO DEPLOYMENT SCRIPT
 * Deploy TipJar contract for testing and demo purposes
 * Works without requiring private keys - uses local hardhat network
 */

const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying TipJar for Demo/Testing...");
  
  // Get deployer account
  const [deployer] = await hre.ethers.getSigners();
  
  console.log("📝 Deploying with account:", deployer.address);
  
  // Check if we're on a real network
  const network = hre.network.name;
  console.log("🌐 Network:", network);
  
  if (network !== "hardhat" && network !== "localhost") {
    console.log("💰 Account balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "ETH");
  }

  // Deploy the TipJar contract
  const TipJar = await hre.ethers.getContractFactory("TipJar");
  
  // Use deployer as fee recipient
  const feeRecipient = deployer.address;
  
  console.log("🏗️ Deploying TipJar with fee recipient:", feeRecipient);
  
  try {
    const tipJar = await TipJar.deploy(feeRecipient);
    
    console.log("⏳ Waiting for deployment...");
    await tipJar.waitForDeployment();
    
    const contractAddress = await tipJar.getAddress();
    
    console.log("\n✅ TipJar deployed successfully!");
    console.log("📍 Contract address:", contractAddress);
    console.log("🌐 Network:", network);
    console.log("🏪 Fee recipient:", feeRecipient);
    
    // Test basic contract functions
    console.log("\n📊 Contract verification:");
    console.log("- Total tips:", await tipJar.getTotalTips());
    console.log("- Platform fee:", await tipJar.platformFeePercent(), "basis points (2.5%)");
    console.log("- Minimum tip:", hre.ethers.formatEther(await tipJar.minimumTipAmount()), "ETH");
    console.log("- Owner:", await tipJar.owner());
    console.log("- Paused:", await tipJar.paused());
    
    console.log("\n🔧 Frontend Configuration:");
    console.log("Copy this to your .env file:");
    console.log(`REACT_APP_CONTRACT_ADDRESS=${contractAddress}`);
    console.log(`REACT_APP_NETWORK=${network}`);
    
    if (network === "base-sepolia") {
      console.log(`REACT_APP_CHAIN_ID=84532`);
      console.log("\n🌐 View on BaseScan:");
      console.log(`https://sepolia.basescan.org/address/${contractAddress}`);
    } else if (network === "base") {
      console.log(`REACT_APP_CHAIN_ID=8453`);
      console.log("\n🌐 View on BaseScan:");
      console.log(`https://basescan.org/address/${contractAddress}`);
    } else {
      console.log(`REACT_APP_CHAIN_ID=31337`);
      console.log("\n🌐 Local network - use for testing");
    }
    
    console.log("\n🎯 Ready for:");
    console.log("1. Frontend integration");
    console.log("2. Browser extension testing");
    console.log("3. End-to-end tip flow");
    console.log("4. Competition demo!");
    
    // Create contract info for easy reference
    const contractInfo = {
      address: contractAddress,
      network: network,
      chainId: network === "base-sepolia" ? 84532 : network === "base" ? 8453 : 31337,
      deployer: deployer.address,
      feeRecipient: feeRecipient,
      deploymentTime: new Date().toISOString()
    };
    
    console.log("\n📋 Contract Info JSON:");
    console.log(JSON.stringify(contractInfo, null, 2));
    
    return contractInfo;
    
  } catch (error) {
    console.error("❌ Deployment failed:", error.message);
    
    if (error.message.includes("insufficient funds")) {
      console.log("\n💡 Need funds? Get testnet ETH from:");
      console.log("🚰 Base Sepolia: https://coinbase.com/faucets/base-ethereum-sepolia-faucet");
    }
    
    throw error;
  }
}

main()
  .then((info) => {
    console.log(`\n🎉 SUCCESS! Contract deployed to ${info.network}`);
    console.log(`📍 Address: ${info.address}`);
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Deployment failed:", error);
    process.exit(1);
  });
