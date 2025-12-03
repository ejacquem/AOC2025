const pipe =
  <A>(x: A) =>
  <B>(f: (x: A) => B) =>
    f(x);

const input = `
1
2
3
4
5
`.trim();

const parse = (str: string) =>
  str.split("\n").map(Number);

// TODO: implement these using FP principles
const sum = (nums: number[]) => {};
const product = (nums: number[]) => {};
const max = (nums: number[]) => {};
const evens = (nums: number[]) => {};

const result = pipe(input)(parse);

console.log({
  sum: sum(result),
  product: product(result),
  max: max(result),
  evens: evens(result)
});
