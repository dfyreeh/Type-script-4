function getMax<T extends number | string>(arr: T[]): T | undefined {
  if (arr.length === 0) return undefined;

  if (typeof arr[0] === "number") {
    return arr.reduce((max, curr) =>
      typeof curr === "number" && curr > (max as number) ? curr : max
    ) as T;
  } else if (typeof arr[0] === "string") {
    return arr.reduce((max, curr) =>
      typeof curr === "string" && curr.length > (max as string).length
        ? curr
        : max
    ) as T;
  }

  return undefined;
}

console.log(getMax([5, 10, 3, 8]));
console.log(getMax(["apple", "banana", "watermelon"]));
console.log(getMax([]));
