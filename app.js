/**
 * Exercise 1.
 * Write a function called squareAndSum that takes in any number of arguments, squares them, then sums all of the squares.
*/
const squareAndSum = (...args) => {
    return args.reduce((acc, num) => num * num + acc, 0);
}
console.log(squareAndSum(2, 4, 3));
console.log(squareAndSum(1, 2));

/**
 * Exercise 2.
 * Write a function called combineTwoArrays that takes in two arrays as arguments, and returns a single array that combines both (using the spread operator).
*/
const combineTwoArrays = (arr1, arr2) => {
    return [...arr1, ...arr2];
}
console.log(combineTwoArrays([3, 6, 7, 8], [2, 7, 3, 1]));
console.log(combineTwoArrays([2, 7, 3, 1], [2, 7, 4, 12]));