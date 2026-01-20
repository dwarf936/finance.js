const Finance = require('./finance.js'); 
const finance = new Finance(); 

// Debug the IRR calculation
function debugIRR() {
  const cf = [-500000, 200000, 300000, 200000];
  
  // Test different rates around 18.82
  const rates = [18.81, 18.82, 18.83, 18.84];
  
  console.log('Testing NPV at different rates:');
  rates.forEach(rate => {
    let npv = cf[0];
    const rrate = 1 + rate/100;
    for (let i = 1; i < cf.length; i++) {
      npv += cf[i] / Math.pow(rrate, i);
    }
    console.log(`Rate: ${rate}%, NPV: ${npv.toFixed(6)}`);
  });
  
  // Get the actual result
  const result = finance.IRR(...cf);
  console.log(`\nIRR result: ${result}`);
}

debugIRR();
