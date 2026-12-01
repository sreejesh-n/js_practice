const reduce = function (array, reducer, initValue) {
  let accumulator = initValue;

  for (const element of array) {
    accumulator = reducer(accumulator, element);
  }

  return accumulator;
};

const map = function (array, mapper) {
  return reduce(
    array,
    function (accumulator, element) {
      accumulator.push(mapper(element));

      return accumulator;
    },
    [],
  );
};

const double = map([1, 2, 3, 4], function (x) {
  return x * 2;
});

const upperCase = map(
  ["hay", "hello", "nice"],
  function (string) {
    return string.toUpperCase();
  },
  [],
);

const square = map([], function (x) {
  return x * x;
});

console.log({ double, upperCase, squre: square });
