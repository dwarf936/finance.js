const Finance = require('./finance.js'); 
const finance = new Finance(); 
const result = finance.IRR(-500000, 200000, 300000, 200000); 
console.log('IRR result:', result);
