function flatten(arr) {
    var result = [];
    for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
        var item = arr_1[_i];
        result = result.concat(item);
    }
    return result;
}
var numbers = [[1, 2], [3, 4], [5, 6]];
console.log(flatten(numbers));
var fruits = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(fruits));
/*const words = [['a', 'b'], ['c'], ['d', 'e']];
console.log(flatten(words)); */ 
