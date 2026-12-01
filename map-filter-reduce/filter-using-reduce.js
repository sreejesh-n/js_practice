const reduce = function (array, reducer, initValue) {
  let accumulator = initValue;

  for (const element of array) {
    accumulator = reducer(accumulator, element);
  }

  return accumulator;
};

const filter = function (array, predicate) {
  return reduce(
    array,
    function (accumulator, element) {
      return predicate(element) ? [...accumulator, element] : [...accumulator];
    },
    [],
  );
};

const oddNumbers = filter([1, 2, 3, 4, 5], function (number) {
  return number % 2 !== 0;
});

console.log(oddNumbers);
