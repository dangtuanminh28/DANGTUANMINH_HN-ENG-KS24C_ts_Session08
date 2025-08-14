function flatten<T>(arr: T[][]): T[] {
    let result: T[] = [];
    for (let item of arr) {
        result = result.concat(item);
    }
    return result;
}

const numbers = [[1, 2], [3, 4], [5, 6]];
console.log(flatten(numbers));

const fruits = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(fruits));

/*const words = [['a', 'b'], ['c'], ['d', 'e']];
console.log(flatten(words)); */