const type = function (value) {
  if (Array.isArray(value)) {
    return "array";
  }

  if (value === null) {
    return "null";
  }

  return typeof value;
};

const copyArray = function (arr) {
  const copy = [];

  for (const element of arr) {
    copy.push(deepCopy(element));
  }

  return copy;
};

const copyObject = function (obj) {
  const copy = {};

  for (const element of Object.keys(obj)) {
    copy[element] = deepCopy(obj[element]);
  }

  return copy;
};

const deepCopy = function (value) {
  switch (type(value)) {
    case "array":
      return copyArray(value);

    case "object":
      return copyObject(value);
  }

  return value;
};
