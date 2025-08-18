import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Deploying TipJar contract to Base...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);
  
  // Check account balance
  const balance = await deployer.getBalance();
  console.log("Account balance:", ethers.utils.formatEther(balance), "ETH");

  // Set fee recipient (can be changed later)
  const feeRecipient = deployer.address; // Change this to your fee collection address

  // Deploy the contract
  const TipJar = await ethers.getContractFactory("TipJar");
  const tipJar = await TipJar.deploy(feeRecipient);

  console.log("Waiting for deployment...");
  await tipJar.deployed();

  console.log("✅ TipJar deployed to:", tipJar.address);
  console.log("Fee recipient set to:", feeRecipient);
  
  // Wait a bit before verification
  console.log("Waiting for block confirmations...");
  await tipJar.deployTransaction.wait(6);
  
  console.log("🚀 Contract ready for use!");
  console.log("Contract address:", tipJar.address);
  console.log("Transaction hash:", tipJar.deployTransaction.hash);
  
  // Save deployment info
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: tipJar.address,
    deployerAddress: deployer.address,
    feeRecipient: feeRecipient,
    transactionHash: tipJar.deployTransaction.hash,
    timestamp: new Date().toISOString()
  };
  
  console.log("\n📋 Deployment Summary:");
  console.log(JSON.stringify(deploymentInfo, null, 2));
  
  return tipJar.address;
}

main()
  .then((contractAddress) => {
    console.log(`\n🎉 Deployment successful!`);
    console.log(`Add this to your .env file:`);
    console.log(`REACT_APP_CONTRACT_ADDRESS=${contractAddress}`);
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
