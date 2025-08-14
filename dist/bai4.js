var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
function mergeObjects(objA, objB) {
    return __assign(__assign({}, objA), objB);
}
var person = {
    name: "Đặng Minh",
    age: 19
};
var address = {
    email: "minh@gmail.com",
    home: "Quảng Ninh"
};
var merged = mergeObjects(person, address);
console.log(merged);
