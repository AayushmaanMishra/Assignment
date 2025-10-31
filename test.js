const { mergeTimeRanges } = require('./module');

const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold1 = 200;
console.log("Example 1 Output:");
console.log(mergeTimeRanges(ranges1, threshold1));
console.log("\n");

const ranges2 = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold2 = 4;
console.log("Example 2 Output:");
console.log(mergeTimeRanges(ranges2, threshold2));
console.log("\n");

const ranges3 = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];
const threshold3 = 3;
console.log("Example 3 Output:");
console.log(mergeTimeRanges(ranges3, threshold3));
console.log("\n");

const ranges4 = [
  [5000, 6000],
  [1000, 2000],
  [1500, 2500],
  [5800, 7000],
  [7050, 7100]
];
const threshold4 = 100;
console.log("Example 4 Output:");
console.log(mergeTimeRanges(ranges4, threshold4));
console.log("\n");

const ranges5 = [];
const threshold5 = 50;
console.log("Example 5 Output:");
console.log(mergeTimeRanges(ranges5, threshold5));
console.log("\n");
