function getMax(arr) {
    if (arr.length === 0)
        return undefined;
    if (typeof arr[0] === "number") {
        return arr.reduce(function (max, curr) {
            return typeof curr === "number" && curr > max ? curr : max;
        });
    }
    else if (typeof arr[0] === "string") {
        return arr.reduce(function (max, curr) {
            return typeof curr === "string" && curr.length > max.length
                ? curr
                : max;
        });
    }
    return undefined;
}
console.log(getMax([5, 10, 3, 8]));
console.log(getMax(["apple", "banana", "watermelon"]));
console.log(getMax([]));
