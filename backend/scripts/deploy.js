const hre = require("hardhat");

async function main() {
  console.log("Deploying RentalAgreement contract...");

  const RentalAgreement = await hre.ethers.getContractFactory("RentalAgreement");
  const rentalAgreement = await RentalAgreement.deploy();

  await rentalAgreement.waitForDeployment();

  const address = await rentalAgreement.getAddress();
  console.log("✅ RentalAgreement deployed to:", address);
  console.log("\n📝 Add this to your .env file:");
  console.log(`CONTRACT_ADDRESS=${address}`);
  console.log("\n🔗 Network:", hre.network.name);
  
  return address;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

