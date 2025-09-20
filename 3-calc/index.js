const { add } = require('./add');
const { subtract } = require('./subtract');
const { divide } = require('./divide');
const { multiply } = require('./multiply');

try {
    const [,, a, b, operation] = process.argv;
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
        throw new Error('Both arguments must be valid numbers.');
    }

    let result;
    switch (operation) {
        case 'add':
            result = add(numA, numB);
            break;
        case 'subtract':
            result = subtract(numA, numB);
            break;
        case 'multiply':
            result = multiply(numA, numB);
            break;
        case 'divide':
            if (numB === 0) {
                throw new Error('Cannot divide by zero.');
            }
            result = divide(numA, numB);
            break;
        default:
            throw new Error('Invalid operation. Use add, subtract, multiply, or divide.');
    }

    console.log(`Result: ${result}`);
} catch (error) {
    console.error(`Error: ${error.message}`);
}