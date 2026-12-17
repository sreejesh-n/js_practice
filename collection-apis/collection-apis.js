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

const intersection = (firstItems, secondItems) =>
  firstItems.reduce(
    (commonValues, value) =>
      isUniqueCommonValue(value, commonValues, secondItems)
        ? [...commonValues, value]
        : [...commonValues],
    [],
  );

const drop = (items, count) => items.slice(count);

const take = (items, count) => items.slice(0, count);

const pick = (object, keys) =>
  keys.reduce(
    (selectedKeys, key) =>
      object[key] === undefined
        ? { ...selectedKeys }
        : { ...selectedKeys, [key]: object[key] },
    {},
  );

const chunk = (items, size) => {
  const result = [[]];

  for (const item of items) {
    if (!(result.at(-1).length < size)) {
      result.push([]);
    }

    result.at(-1).push(item);
  }

  return result;
};

const compact = (items) =>
  items.reduce(
    (result, value) => (value ? [...result, value] : [...result]),
    [],
  );

module.exports = {
  partitionBy,
  orderBy,
  difference,
  intersection,
  drop,
  take,
  pick,
  chunk,
  compact,
};
