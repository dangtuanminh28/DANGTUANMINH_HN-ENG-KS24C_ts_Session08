interface Person {
    name: string;
    age: number;
    job: string;
}

function partialUpdate<T>(obj: T, updates: Partial<T>): T {
    return { ...obj, ...updates };
}

let person: Person = { name: "Alice", age: 20, job: "Developer" };

console.log(partialUpdate({ name: "Alice", age: 20, job: "Developer" }, { age: 31 }));
console.log(partialUpdate({ name: "Alice", age: 30, job: "Developer" }, { name: "Bob", job: "Designer" }));