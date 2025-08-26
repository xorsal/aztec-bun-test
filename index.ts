import { DripperContract } from '@defi-wonderland/aztec-standards/current/artifacts/Dripper.js';

async function main() {
  
  console.log("🔍 Testing aztec-standards resolution...");
  console.log("✅ Dripper contract artifact available:", !!DripperContract.artifact);
  console.log("✅ Dripper contract name:", DripperContract.artifact.name);
  console.log("✅ Dripper contract functions:", DripperContract.artifact.functions.map(f => f.name));
}

main().catch(console.error);