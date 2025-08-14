function reverseArray<T>(arr: T[]): T[] {
    return arr.reverse();
}

const numbers = reverseArray<number>([1, 2, 3]);
console.log(numbers);

const words = reverseArray<string>(['a', 'b', 'c']);
console.log(words);