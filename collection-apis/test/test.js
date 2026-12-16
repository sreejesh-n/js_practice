const assert = require("assert");
const { describe, it } = require("node:test");
const apis = require("../collection-apis");

describe("Partition by", () => {
  it("[1, 3, 2, 4, 5] => [[1, 3], [2, 4], [5]]", () => {
    assert.deepStrictEqual(
      apis.partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
      [[1, 3], [2, 4], [5]],
    );
  });

  it("[1, 3, 5, 7] => [[1, 3, 5, 7]],", () => {
    assert.deepStrictEqual(
      apis.partitionBy([1, 3, 5, 7], (n) => n % 2),
      [[1, 3, 5, 7]],
    );
  });

  it("[2, 4, 6, 8] => [[2, 4, 6, 8]],", () => {
    assert.deepStrictEqual(
      apis.partitionBy([2, 4, 6, 8], (n) => n % 2),
      [[2, 4, 6, 8]],
    );
  });

  it("[1, 2, 4, 6] => [[1], [2, 4, 6]],", () => {
    assert.deepStrictEqual(
      apis.partitionBy([1, 2, 4, 6], (n) => n % 2),
      [[1], [2, 4, 6]],
    );
  });
});

describe("Order by", () => {
  it(`["ant", "elephant", "cat"] => ["elephant", "ant", "cat"]`, () => {
    assert.deepStrictEqual(
      apis.orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"),
      ["elephant", "ant", "cat"],
    );
  });
});

describe("Difference", () => {
  it("[3, 1, 2, 1], [2, 3] => [1, 1]", () => {
    assert.deepStrictEqual(apis.difference([3, 1, 2, 1], [2, 3]), [1, 1]);
  });
});

describe("Intersection", () => {
  it("[3, 1, 3, 2], [2, 3, 4] => [3, 2]", () => {
    assert.deepStrictEqual(apis.intersection([3, 1, 3, 2], [2, 3, 4]), [3, 2]);
  });
});
