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

/**
 * Exercise 3.
 * Write a function called onlyUniques that can take in any number of arguments, and returns an array of only the unique arguments.
*/
// const onlyUniques = (...args) => [...new Set(args)]; ---> Alternative solution!
const onlyUniques = (...args) => {
    return args.reduce((acc, ele) => acc.includes(ele) ? acc : [...acc, ele], []);
};
console.log(onlyUniques('cat', 'cat', 'dog', 'pig'));
console.log(onlyUniques(1, 4, 7, 1, 2, 7, 4));