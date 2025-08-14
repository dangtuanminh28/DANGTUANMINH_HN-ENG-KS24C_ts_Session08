function findElement(arr, value) {
    for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
        var item = arr_1[_i];
        if (item === value) {
            return item;
        }
    }
    return undefined;
}
var numbers = [1, 3, 5, 8, 11];
console.log(findElement(numbers, 4));
console.log("\u0110\u00E3 t\u00ECm th\u1EA5y: ".concat(findElement(numbers, 3)));
var words = ["a", "b", "c"];
console.log("\u0110\u00E3 t\u00ECm th\u1EA5y: ".concat(findElement(words, "a")));
console.log(findElement(words, "t"));
