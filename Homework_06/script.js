// Task #1

const temperatures = [10, 12, 11, 15, 14, 18];
let countDays = 0;
let maxIncrease = 0;
let firstDay = 0;
let secondDay = 0;
let maxDays = [];

for (let i = 1; i < temperatures.length; i++) {
  let difference = temperatures[i] - temperatures[i - 1];

  if (temperatures[i] > temperatures[i - 1]) {
    countDays++;
  }
  if (difference > maxIncrease) {
    maxIncrease = difference;
    firstDay = i;
    secondDay = i + 1;
    maxDays = [];
    maxDays.push([firstDay, secondDay]);
  } else if (difference === maxIncrease) {
    firstDay = i;
    secondDay = i + 1;
    maxDays.push([firstDay, secondDay]);
  }
}

console.log(`Temperature high is ${countDays} days`);
console.log(`Maximum increase is ${maxIncrease}°C`);
console.log(`The days with the maximum increase are day ${firstDay} and ${secondDay} days`);
console.log(`The days with the maximum increase are: ${maxDays[0][0]} and ${maxDays[0][1]}`);


// Task #2

const productPrices = [120, 250, 80, 340, 150];
const budget = 500;
const selectedProducts = [];
let totalCost = 0;
let firstNotIncludedItem = null;

for (let i = 0; i < productPrices.length; i++) {
  if (totalCost + productPrices[i] > budget) {
    firstNotIncludedItem = i + 1;
    break;
  }

  selectedProducts.push(productPrices[i]);
  totalCost += productPrices[i];
}

console.log(`Selected products: ${selectedProducts}`);
console.log(`Number of selected products: ${selectedProducts.length}`);
console.log(`Total cost: ${totalCost}`);
console.log(`Remaining budget: ${budget - totalCost}`);
console.log(
  `First product not included: ${firstNotIncludedItem ?? "none"}`
);


// Task #3

const measurements = [12, , undefined, 15, , 18, undefined, 20];
const emptyIndices = [];
const undefinedIndices = [];
const validResults = [];

for (let i = 0; i < measurements.length; i++) {
  if (i in measurements) {
    if (measurements[i] === undefined) {
      undefinedIndices.push(i);
    } else if (
      typeof measurements[i] === "number" && Number.isFinite(measurements[i])
    ) {
      validResults.push(measurements[i]);
    }
  } else {
    emptyIndices.push(i);
  }
}

let sum = 0;
for (let i = 0; i < validResults.length; i++) {
  sum += validResults[i];
}
const average = validResults.length > 0 ? sum / validResults.length : null;

console.log(`Empty positions: ${emptyIndices.length}; indices: ${emptyIndices}`);
console.log(
  `Undefined values: ${undefinedIndices.length}; indices: ${undefinedIndices}`
);
console.log(`Valid results: ${validResults}`);
console.log(`Sum: ${sum}`);
console.log(`Average: ${average === null ? "not available" : average}`);


// Task #4

const testResults = [40, 95, -10, 100, 120, 0, 80];
const originalTestResults = testResults.slice();
let removedCount = 0;

for (let i = testResults.length - 1; i >= 0; i--) {
  if (
    typeof testResults[i] !== "number" ||
    testResults[i] < 0 ||
    testResults[i] > 100
  ) {
    testResults.splice(i, 1);
    removedCount++;
  } else {
    testResults[i] = Math.min(testResults[i] * 1.1, 100);
  }
}

const newArrayResults = [];
for (let i = 0; i < originalTestResults.length; i++) {
  if (
    typeof originalTestResults[i] === "number" &&
    originalTestResults[i] >= 0 &&
    originalTestResults[i] <= 100
  ) {
    newArrayResults.push(Math.min(originalTestResults[i] * 1.1, 100));
  }
}

console.log(`In-place results: ${testResults}`);
console.log(`Removed invalid values: ${removedCount}`);
console.log(`New array results: ${newArrayResults}`);
console.log(
  `Results match: ${JSON.stringify(testResults) === JSON.stringify(newArrayResults)}`
);

