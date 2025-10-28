// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((val, i) => {
    console.log(`Value: ${val}, index: ${i}.`);
  });
};

const makePeopleHappy = (people) => {
  people.forEach((p) => {
    p.isHappy = true;
  });
  // return nothing
};

const getEvenNumbers = (nums) => {
  return nums.filter((n) => n % 2 === 0);
};

const doubleEveryNumber = (nums) => {
  return nums.map((n) => n * 2);
};

const convertToBooleans = (values) => {
  return values.map(Boolean);
};

// Create your own Higher Order Functions:
const myForEach = (arr, callback) => {
  for (let i = 0; i < arr.length; i++) {
    // per instructions: only pass the value
    callback(arr[i]);
  }
  // return undefined implicitly
};

const myMap = (arr, transform) => {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(transform(arr[i]));
  }
  return result;
};

const myFilter = (arr, test) => {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (test(arr[i])) result.push(arr[i]);
  }
  return result;
};

const myFind = (arr, test) => {
  for (let i = 0; i < arr.length; i++) {
    if (test(arr[i])) return arr[i];
  }
  return undefined;
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
