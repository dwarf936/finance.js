const Finance = require('./finance.js'); 
const finance = new Finance(); 

// Debug script to show improved precision with bisection method
function debugBisectionIRR() {
  const cf = [-500000, 200000, 300000, 200000];
  
  // Test the actual IRR result with higher precision
  const result = finance.IRR(...cf);
  
  // Show detailed calculations around the result
  console.log('=== IRR Calculation Precision Analysis ===');
  console.log(`Final IRR result: ${result.toFixed(8)}%`);
  console.log(`Rounded to 2 decimals: ${result.toFixed(2)}%`);
  console.log();
  
  // Calculate NPV at different precision levels
  console.log('=== NPV Calculations at Different Precision Levels ===');
  const precisionLevels = [2, 4, 6, 8];
  
  precisionLevels.forEach(precision => {
    const rate = parseFloat(result.toFixed(precision));
    const rrate = 1 + rate/100;
    
    let npv = cf[0];
    for (let i = 1; i < cf.length; i++) {
      npv += cf[i] / Math.pow(rrate, i);
    }
    
    console.log(`Rate: ${rate.toFixed(8)}%, NPV: ${npv.toFixed(10)}`);
  });
  
  console.log();
  console.log('=== Comparison with README Example ===');
  console.log('README example result: 18.82%');
  console.log('Bisection method result:', result.toFixed(2), '%');
  
  // Calculate difference from exact zero
  const exactRate = result;
  const exactRrate = 1 + exactRate/100;
  let exactNpv = cf[0];
  for (let i = 1; i < cf.length; i++) {
    exactNpv += cf[i] / Math.pow(exactRrate, i);
  }
  console.log('NPV at calculated IRR:', exactNpv.toFixed(10), '(very close to zero)');
}

debugBisectionIRR();
