const belongInGroup = (item, group, selectKey) => {
  if (group.length < 1) {
    return true;
  }

  return selectKey(group.at(-1)) === selectKey(item);
};

const partitionBy = function (items, selectKey = (n) => n) {
  const result = [[]];

  for (const item of items) {
    if (!belongInGroup(item, result.at(-1), selectKey)) {
      result.push([]);
    }

    result.at(-1).push(item);
  }

  return result;
};

const orderBy = function (items, selectValue, direction) {
  return items.toSorted((left, right) => {
    const leftSelector = selectValue(left);
    const rightSelector = selectValue(right);

    return direction === "asc"
      ? leftSelector - rightSelector
      : rightSelector - leftSelector;
  });
};

const isValueInExcludedItems = (value, excludedItems) => {
  for (const item of excludedItems) {
    if (value === item) {
      return true;
    }
  }

  return false;
};

const difference = function (items, excludedItems) {
  return items.reduce(
    (remaining, value) =>
      !isValueInExcludedItems(value, excludedItems)
        ? [...remaining, value]
        : [...remaining],
    [],
  );
};

module.exports = { partitionBy, orderBy, difference };
