function mergeObjects<T, U>(objA: T, objB: U): T & U {
    return { ...objA, ...objB };
}

let person = {
    name: "Đặng Minh",
    age: 19
};
let address = {
    email: "minh@gmail.com",
    home: "Quảng Ninh"
};

let merged = mergeObjects(person, address);
console.log(merged);