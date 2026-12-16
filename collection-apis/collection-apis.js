const belongInGroup = (item, group, selectKey) => {
  if (group.length < 1) {
    return true;
  }

  return selectKey(group.at(-1)) === selectKey(item);
};

const partitionBy = (items, selectKey = (n) => n) => {
  const result = [[]];

  for (const item of items) {
    if (!belongInGroup(item, result.at(-1), selectKey)) {
      result.push([]);
    }

    result.at(-1).push(item);
  }

  return result;
};

const orderBy = (items, selectValue, direction) =>
  items.toSorted((left, right) => {
    const leftSelector = selectValue(left);
    const rightSelector = selectValue(right);

    return direction === "asc"
      ? leftSelector - rightSelector
      : rightSelector - leftSelector;
  });

const difference = (items, excludedItems) =>
  items.reduce(
    (remaining, value) =>
      !excludedItems.includes(value) ? [...remaining, value] : [...remaining],
    [],
  );

const isUniqueCommonValue = (value, commonValues, secondItems) =>
  !commonValues.includes(value) && secondItems.includes(value);

const intersection = (firstItems, secondItems) => {
  return firstItems.reduce(
    (commonValues, value) =>
      isUniqueCommonValue(value, commonValues, secondItems)
        ? [...commonValues, value]
        : [...commonValues],
    [],
  );
};

const drop = (items, count) => items.slice(count);

module.exports = { partitionBy, orderBy, difference, intersection, drop };
