function findMode(arr) {
  let frequency = {};
  for (let num of arr) {
    frequency[num] = (frequency[num] || 0) + 1;
  }
  let maxFrequency = Math.max(...Object.values(frequency));
  for (let num of arr) {
    if (frequency[num] === maxFrequency) {
      return num;
    }
  }
}

let result1 = findMode([1, 2, 2, 3, 3, 3, 4]);
console.log(result1); // 3

let result2 = findMode([7, 7, 1, 1, 7]);
console.log(result2); // 7

let result3 = findMode([7, 7, 1, 1, 7, 1]);
console.log(result3); // 7
