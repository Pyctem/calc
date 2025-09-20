const { calcEmitter } = require('./emitter');

try {
    const [,, a, b, operation] = process.argv;
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
        throw new Error('Both arguments must be valid numbers.');
    }

    switch (operation) {
        case 'add':
            calcEmitter.emit('add', numA, numB);
            break;
        case 'subtract':
            calcEmitter.emit('subtract', numA, numB);
            break;
        case 'multiply':
            calcEmitter.emit('multiply', numA, numB);
            break;
        case 'divide':
            if (numB === 0) {
                throw new Error('Cannot divide by zero.');
            }
            calcEmitter.emit('divide', numA, numB);
            break;
        default:
            throw new Error('Invalid operation. Use add, subtract, multiply, or divide.');
    }
} catch (error) {
    console.error(`Error: ${error.message}`);
}