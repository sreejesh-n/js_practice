const assert = require("assert");
const { describe, it } = require("node:test");
const apis = require("../collection-apis");

describe("Partition by", () => {
  it("partitionBy([1, 3, 2, 4, 5], n => n % 2) -> [[1, 3], [2, 4], [5]]", () => {
    assert.deepStrictEqual(
      apis.partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
      [[1, 3], [2, 4], [5]],
    );
  });

  it("partitionBy([1, 3, 5, 7], n => n % 2) -> [[1, 3, 5, 7]],", () => {
    assert.deepStrictEqual(
      apis.partitionBy([1, 3, 5, 7], (n) => n % 2),
      [[1, 3, 5, 7]],
    );
  });

  it("partitionBy([2, 4, 6, 8], n => n % 2) -> [[2, 4, 6, 8]],", () => {
    assert.deepStrictEqual(
      apis.partitionBy([2, 4, 6, 8], (n) => n % 2),
      [[2, 4, 6, 8]],
    );
  });

  it("partitionBy([1, 2, 4 ,6], n => n % 2) -> [[1], [2, 4, 6]],", () => {
    assert.deepStrictEqual(
      apis.partitionBy([1, 2, 4, 6], (n) => n % 2),
      [[1], [2, 4, 6]],
    );
  });
});

describe("Order by", () => {
  it(`orderBy(["ant", "elephant", "cat"], word => word.length, "desc") -> ["elephant", "ant", "cat"]`, () => {
    assert.deepStrictEqual(
      apis.orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"),
      ["elephant", "ant", "cat"],
    );
  });
});

describe("Difference", () => {
  it("difference([3, 1, 2, 1], [2, 3]) -> [1, 1]", () => {
    assert.deepStrictEqual(apis.difference([3, 1, 2, 1], [2, 3]), [1, 1]);
  });
});

describe("Intersection", () => {
  it("intersection([3, 1, 3, 2], [2, 3, 4]) -> [3, 2]", () => {
    assert.deepStrictEqual(apis.intersection([3, 1, 3, 2], [2, 3, 4]), [3, 2]);
  });
});

describe("Drop", () => {
  it("drop([10, 20, 30, 40], 2) -> [30, 40]", () => {
    assert.deepStrictEqual(apis.drop([10, 20, 30, 40], 2), [30, 40]);
  });
});

describe("Take", () => {
  it("take([10, 20, 30, 40], 2) -> [10, 20]", () => {
    assert.deepStrictEqual(apis.take([10, 20, 30, 40], 2), [10, 20]);
  });
});

describe("Pick", () => {
  it(`pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]) -> { name: "Asha", score: 0 }`, () => {
    assert.deepStrictEqual(
      apis.pick({ name: "Asha", score: 0, team: "Blue" }, [
        "name",
        "score",
        "city",
      ]),
      { name: "Asha", score: 0 },
    );
  });
});

describe("Chunk", () => {
  it(`chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]]`, () => {
    assert.deepStrictEqual(apis.chunk([1, 2, 3, 4, 5], 2), [
      [1, 2],
      [3, 4],
      [5],
    ]);
  });

  it(`chunk([1, 2, 3, 4, 5], 1) -> [[1], [2], [3] , [4], [5]]`, () => {
    assert.deepStrictEqual(apis.chunk([1, 2, 3, 4, 5], 1), [
      [1],
      [2],
      [3],
      [4],
      [5],
    ]);
  });

  it(`chunk([1, 2, 3, 4, 5], 4) -> [[1, 2, 3, 4], [5]]`, () => {
    assert.deepStrictEqual(apis.chunk([1, 2, 3, 4, 5], 4), [[1, 2, 3, 4], [5]]);
  });
});

describe("Compact", () => {
  it(`compact([0, "0", false, 2, "", null, "hi", []]) -> ["0", 2, "hi", []]`, () => {
    assert.deepStrictEqual(
      apis.compact([0, "0", false, 2, "", null, "hi", []]),
      ["0", 2, "hi", []],
    );
  });

  it(`compact([[], {}, true, 1, "hello"]) -> [[], {}, true, 1, "hello"]`, () => {
    assert.deepStrictEqual(apis.compact([[], {}, true, 1, "hello"]), [
      [],
      {},
      true,
      1,
      "hello",
    ]);
  });

  it(`compact([false, 0, "", NaN, undefined, null]) -> [false, 0, "", NaN, undefined, null]`, () => {
    assert.deepStrictEqual(
      apis.compact([false, 0, "", NaN, undefined, null]),
      [],
    );
  });
});
