const Finance = require('./finance.js');
const finance = new Finance();

// Test the exact example from README
const irr = finance.IRR(-500000, 200000, 300000, 200000);
console.log('IRR result:', irr);
console.log('Expected:', 18.82);
