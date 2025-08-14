function predicate<T>(arr: T[]): T | undefined {
    for (let item of arr) {
        if (typeof item === "number" && item % 2 === 0) {
            return item;
        }
    }
    return undefined;
}

let numbers = [1, 3, 5, 8, 11];
let strings = ["a", "b", "c"];

console.log(`${predicate(numbers)}: chia hết cho 2`);
console.log(predicate(strings));