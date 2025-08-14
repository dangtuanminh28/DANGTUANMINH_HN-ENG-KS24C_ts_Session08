function predicate(arr) {
    for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
        var item = arr_1[_i];
        if (typeof item === "number" && item % 2 === 0) {
            return item;
        }
    }
    return undefined;
}
var numbers = [1, 3, 5, 8, 11];
var strings = ["a", "b", "c"];
console.log("".concat(predicate(numbers), ": chia h\u1EBFt cho 2"));
console.log(predicate(strings));
