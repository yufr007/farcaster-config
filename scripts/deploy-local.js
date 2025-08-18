/**
 * LOCAL DEPLOYMENT SCRIPT
 * Deploy TipJar contract locally for testing (no real funds needed)
 */

const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying TipJar contract locally...");

  // Get the deployer account (local hardhat account)
  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 Deploying with account:", deployer.address);
  console.log("💰 Account balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)));

  // Deploy the TipJar contract
  const TipJar = await hre.ethers.getContractFactory("TipJar");
  
  // Use deployer as fee recipient for simplicity
  const feeRecipient = deployer.address;
  
  console.log("🏗️ Deploying TipJar with fee recipient:", feeRecipient);
  
  const tipJar = await TipJar.deploy(feeRecipient);
  
  await tipJar.waitForDeployment();
  
  const contractAddress = await tipJar.getAddress();
  
  console.log("✅ TipJar deployed successfully!");
  console.log("📍 Contract address:", contractAddress);
  console.log("🏪 Fee recipient:", feeRecipient);
  console.log("💸 Platform fee:", "2.5%");
  console.log("⚖️ Minimum tip:", "0.001 ETH");
  
  // Verify contract deployment
  console.log("\n📊 Contract verification:");
  console.log("- Total tips:", await tipJar.getTotalTips());
  console.log("- Contract balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(contractAddress)));
  console.log("- Platform fee percent:", await tipJar.platformFeePercent(), "basis points");
  
  console.log("\n🔧 Frontend Integration:");
  console.log("Add this to your .env file:");
  console.log(`REACT_APP_CONTRACT_ADDRESS=${contractAddress}`);
  console.log(`REACT_APP_NETWORK=localhost`);
  
  console.log("\n🎯 Next steps:");
  console.log("1. Start local Hardhat node: npx hardhat node");
  console.log("2. Update frontend with contract address");
  console.log("3. Connect MetaMask to localhost:8545");
  console.log("4. Test tipping functionality!");
  
  return contractAddress;
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main()
  .then((address) => {
    console.log(`\n🎉 Deployment completed! Contract: ${address}`);
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
