function findElement<T>(arr: T[], value: T): T | undefined {
    for (let item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}

let numbers = [1, 3, 5, 8, 11];
console.log(findElement(numbers, 4));
console.log(`Đã tìm thấy: ${findElement(numbers, 3)}`);

let words = ["a", "b", "c"];
console.log(`Đã tìm thấy: ${findElement(words, "a")}`);
console.log(findElement(words, "t"));