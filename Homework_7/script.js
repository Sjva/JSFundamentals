// Task #1: Calculate the average grade
let grades = [90, 85, 78, 92, 88];
const passingGrade = 60;
const excellentGrade = 90;

function calculateSUM(...grades) {
  let sum = 0;
  for (const grade of grades) {
    sum += grade;
  }
  return sum;
}

function calculateAverage(grades) {
  let sum = calculateSUM(...grades);
  return sum / grades.length;
}

function isValidGrade(grade, min = 0, max = 100) {
  return grade >= min && grade <= max;
}

function validateGrades(grades) {
  return (
    Array.isArray(grades) &&
    grades.length > 0 &&
    grades.every(
      (grade) =>
        typeof grade === "number" &&
        Number.isFinite(grade) &&
        isValidGrade(grade),
    )
  );
}

function countPassedStudents(grades) {
  return grades.filter((grade) => grade >= passingGrade).length;
}

function countExcellentStudents(grades) {
  return grades.filter((grade) => grade >= excellentGrade).length;
}

function calculateSuccessRate(grades) {
  const passed = countPassedStudents(grades);
  return (passed / grades.length) * 100;
}

function countFailedStudents(grades) {
  return grades.filter((grade) => grade < passingGrade).length;
}

function calculateStatistics(grades) {
  const average = calculateAverage(grades);
  const min = Math.min(...grades);
  const max = Math.max(...grades);
  const totalStudents = grades.length;
  const totalSum = calculateSUM(...grades);
  const passedStudents = countPassedStudents(grades);
  const failedStudents = countFailedStudents(grades);
  const excellentStudents = countExcellentStudents(grades);
  const successRate = calculateSuccessRate(grades);
  return {
    average,
    min,
    max,
    totalStudents,
    totalSum,
    passedStudents,
    failedStudents,
    excellentStudents,
    successRate,
  };
}

if (!validateGrades(grades)) {
  console.log("Error: Invalid grades array!");
} else {
  const results = calculateStatistics(grades);

  console.log("Average grade:", results.average);
  console.log("Minimum grade:", results.min);
  console.log("Maximum grade:", results.max);
  console.log("Total students:", results.totalStudents);
  console.log("Total sum:", results.totalSum);
  console.log("Passed students:", results.passedStudents);
  console.log("Failed students:", results.failedStudents);
  console.log("Excellent students:", results.excellentStudents);
  console.log("Success rate:", results.successRate.toFixed(2) + "%");
}

// Task #2

const temps = [72, 75, 79, 80, 68, 65, 70, 74, 78, 82];

function analyzeTemperatures(...temperatures) {
  if (temperatures.length === 0) {
    return null;
  }

  if (
    !temperatures.every(
      (temp) =>
        typeof temp === "number" &&
        Number.isFinite(temp) &&
        temp >= -50 &&
        temp <= 50,
    )
  ) {
    console.log("Error: Invalid temperatures array!");
    return null;
  }

  const min = Math.min(...temperatures);
  const max = Math.max(...temperatures);
  const sum = temperatures.reduce((sum, temp) => sum + temp, 0);
  const average = sum / temperatures.length;
  const totalMeasurements = temperatures.length;
  const negativeCount = temperatures.filter((temp) => temp < 0).length;

  return {
    totalMeasurements,
    average,
    min,
    max,
    negativeCount,
  };
}
console.log(analyzeTemperatures(12, -5, 8, 20, -10));

// Task #3

const prices = [100, 250, 500, 750, 1200];
const originalPrices = [100, 250, 500, 750, 1200];
const adjustedPrices = [...originalPrices];

function validatePrices(prices) {
  return (
    Array.isArray(prices) &&
    prices.length > 0 &&
    prices.every(
      (price) =>
        typeof price === "number" && Number.isFinite(price) && price >= 0,
    )
  );
}

function adjustPrices(prices, percentage = 10) {
  if (
    validatePrices(prices) &&
    percentage >= -100 &&
    percentage <= 100 &&
    typeof percentage === "number" &&
    Number.isFinite(percentage)
  ) {
    prices.forEach((price, index) => {
      prices[index] = price * (1 + percentage / 100);
    });
    return prices;
  } else {
    console.log("Error: Invalid prices array!");
    return null;
  }
}

function calculateTotal(prices) {
  return prices.reduce((sum, price) => sum + price, 0);
}

console.log("Before:", originalPrices);
console.log("Copy before:", adjustedPrices);

adjustPrices(adjustedPrices, 10);

console.log("Original after:", originalPrices);
console.log("Copy after:", adjustedPrices);

const totalBefore = calculateTotal(originalPrices);
const totalAfter = calculateTotal(adjustedPrices);
const difference = totalAfter - totalBefore;

const result = {
  originalPrices,
  adjustedPrices,
  totalBefore,
  totalAfter,
  difference,
};

console.log(result);

