/**
 * Exercise 1.
 * Write a function called squareAndSum that takes in any number of arguments, squares them, then sums all of the squares.
*/
const squareAndSum = (...args) => {
    return args.reduce((acc, num) => num * num + acc, 0);
}
console.log(squareAndSum(2, 4, 3));
console.log(squareAndSum(1, 2));