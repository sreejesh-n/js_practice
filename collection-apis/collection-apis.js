const belongInGroup = (item, group, selectKey) => {
  if (group.length < 1) {
    return true;
  }

  return selectKey(group.at(-1)) === selectKey(item);
};

const partitionBy = function (items, selectKey = (n) => n) {
  const result = [[]];

  for (const item of items) {
    const lastGroup = result.at(-1);

    if (!belongInGroup(item, lastGroup, selectKey)) {
      result.push([item]);
    } else {
      lastGroup.push(item);
    }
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

module.exports = { partitionBy, orderBy };
