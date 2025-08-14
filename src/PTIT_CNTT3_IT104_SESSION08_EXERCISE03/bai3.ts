function reverseArray<T>(arr: T[]): T[] {
    let result: T[] = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]!);
    }

    return result;
}

let numbers = reverseArray<number>([1, 2, 3]);
console.log(numbers);

let words = reverseArray<string>(['a', 'b', 'c']);
console.log(words);