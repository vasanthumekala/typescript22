function findSmallestValue(numbers: number[]): number | undefined {
  if (numbers.length === 0) return undefined;
  return numbers.reduce(
    (min, value) => (value < min ? value : min),
    numbers[0],
  );
}

const values = [12, 5, 8, 3, 9];
const smallest = findSmallestValue(values);
console.log(smallest);
