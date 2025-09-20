const EventEmitter = require('events');
const { add } = require('./add');
const { subtract } = require('./subtract');
const { divide } = require('./divide');
const { multiply } = require('./multiply');

const calcEmitter = new EventEmitter();

calcEmitter.addListener('add', (a, b) => {
    calcEmitter.emit('result', add(a, b));
})
calcEmitter.addListener('subtract', (a, b) => {
    calcEmitter.emit('result', subtract(a, b));
})
calcEmitter.addListener('multiply', (a, b) => {
    calcEmitter.emit('result', multiply(a, b));
})
calcEmitter.addListener('divide', (a, b) => {
    calcEmitter.emit('result', divide(a, b));
})
calcEmitter.addListener('result', (result) => {
    console.log(`Result: ${result}`);
})

module.exports = { calcEmitter };