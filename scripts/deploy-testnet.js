/**
 * BASE SEPOLIA TESTNET DEPLOYMENT
 * Deploy TipJar contract to Base Sepolia for FREE (using faucet gas)
 * Ready for competition submission
 */

const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying TipJar to Base Sepolia testnet...");
  console.log("💰 Using FREE testnet gas from Base faucet!");

  // Deploy the TipJar contract
  const TipJar = await hre.ethers.getContractFactory("TipJar");
  
  // Use a default fee recipient address (can be updated later)
  const feeRecipient = "0x742d35Cc6643C0532925a3b5aB22fcC8CC9b7C1E"; // Base team address as placeholder
  
  console.log("🏗️ Deploying TipJar with fee recipient:", feeRecipient);
  console.log("⚠️  NOTE: You can update the fee recipient after deployment");
  
  const tipJar = await TipJar.deploy(feeRecipient);
  
  console.log("⏳ Waiting for deployment confirmation...");
  await tipJar.waitForDeployment();
  
  const contractAddress = await tipJar.getAddress();
  
  console.log("\n✅ TipJar deployed successfully to Base Sepolia!");
  console.log("📍 Contract address:", contractAddress);
  console.log("🌐 Network: Base Sepolia Testnet");
  console.log("🏪 Fee recipient:", feeRecipient);
  console.log("💸 Platform fee:", "2.5%");
  console.log("⚖️ Minimum tip:", "0.001 ETH");
  
  // Verify deployment
  console.log("\n📊 Contract verification:");
  try {
    console.log("- Total tips:", await tipJar.getTotalTips());
    console.log("- Platform fee percent:", await tipJar.platformFeePercent(), "basis points");
    console.log("- Owner:", await tipJar.owner());
    console.log("- Paused:", await tipJar.paused());
  } catch (error) {
    console.log("- Contract verification skipped (might need gas)");
  }
  
  console.log("\n🔧 Frontend Integration:");
  console.log("Add these to your .env file:");
  console.log(`REACT_APP_CONTRACT_ADDRESS=${contractAddress}`);
  console.log(`REACT_APP_NETWORK=base-sepolia`);
  console.log(`REACT_APP_CHAIN_ID=84532`);
  
  console.log("\n🎯 BaseScan Explorer:");
  console.log(`https://sepolia.basescan.org/address/${contractAddress}`);
  
  console.log("\n📋 Contract Info for Competition:");
  console.log("╔══════════════════════════════════════════════════╗");
  console.log("║                ONCHAIN TIPJAR                   ║");
  console.log("╠══════════════════════════════════════════════════╣");
  console.log(`║ Contract: ${contractAddress}     ║`);
  console.log("║ Network:  Base Sepolia (Testnet)                ║");
  console.log("║ Chain ID: 84532                                  ║");
  console.log("║ Features: Cross-platform tipping                ║");
  console.log("║ Security: ReentrancyGuard + Pausable            ║");
  console.log("║ Revenue:  2.5% platform fee                     ║");
  console.log("╚══════════════════════════════════════════════════╝");
  
  console.log("\n🏆 Next steps for competition:");
  console.log("1. Update frontend with contract address");
  console.log("2. Test tipping functionality");
  console.log("3. Deploy browser extension");
  console.log("4. Create demo video");
  console.log("5. Submit to Onchain Summer Awards!");
  
  return {
    contractAddress,
    network: "base-sepolia",
    chainId: 84532,
    explorer: `https://sepolia.basescan.org/address/${contractAddress}`
  };
}

main()
  .then((result) => {
    console.log(`\n🎉 DEPLOYMENT SUCCESSFUL! 🎉`);
    console.log(`Contract deployed to: ${result.contractAddress}`);
    console.log(`Explorer: ${result.explorer}`);
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    console.log("\n💡 Troubleshooting:");
    console.log("1. Make sure you have testnet ETH from Base faucet");
    console.log("2. Check your PRIVATE_KEY in .env file");
    console.log("3. Verify network configuration in hardhat.config.js");
    console.log("4. Try again in a few minutes");
    process.exit(1);
  });
