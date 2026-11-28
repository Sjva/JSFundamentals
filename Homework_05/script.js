// Task #1
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const a = new Array(10);
const b = Array.from({ length: 10 });

console.log(numbers); 
console.log(a); 
console.log(b); 

console.log(numbers.length); // 10
console.log(a.length); // 10
console.log(b.length); // 10

console.log(Object.hasOwn(numbers, 0)); // true
console.log(Object.hasOwn(a, 0)); // false
console.log(Object.hasOwn(b, 0)); // false

for (let i = 0; i < a.length; i++) {
 a[i] = (i + 1) ** 2;
}
console.log(a); 

for (let i = 0; i < b.length; i++) {
  b[i] = (i + 1) * 2;
}
console.log(b);

console.log(numbers[0]);  // перший елемент
console.log(numbers.at(-1)); // останній елемент
console.log(numbers.at(-2)); // передостанній елемент

console.log(a[0]);
console.log(a.at(-1));
console.log(a.at(-2));

console.log(b[0]);
console.log(b.at(-1));
console.log(b.at(-2));

console.log(typeof numbers);
console.log(typeof a);
console.log(typeof b);

console.log(Array.isArray(numbers));
console.log(Array.isArray(a));
console.log(Array.isArray(b));

// Task #2

const data = [10, 20, 30, 40, 50];

// Initial array
let count = 0;
for (let i = 0; i < data.length; i++) {
  if (Object.hasOwn(data, i)) {
    count++;
  }
}
console.log(data, data.length, count);

// 1. Add 2.5
data.push(2.5);

count = 0;
for (let i = 0; i < data.length; i++) {
  if (Object.hasOwn(data, i)) {
    count++;
  }
}
console.log(data, data.length, count);

// 2. Add JavaScript
data.push("JavaScript");

count = 0;
for (let i = 0; i < data.length; i++) {
  if (Object.hasOwn(data, i)) {
    count++;
  }
}
console.log(data, data.length, count);

// 3. Assign value at index 10
data[10] = 100;

count = 0;
for (let i = 0; i < data.length; i++) {
  if (Object.hasOwn(data, i)) {
    count++;
  }
}
console.log(data, data.length, count);

// 4. Reduce length to 4
data.length = 4;

count = 0;
for (let i = 0; i < data.length; i++) {
  if (Object.hasOwn(data, i)) {
    count++;
  }
}
console.log(data, data.length, count);

// 5. Increase length to 7
data.length = 7;

count = 0;
for (let i = 0; i < data.length; i++) {
  if (Object.hasOwn(data, i)) {
    count++;
  }
}
console.log(data, data.length, count);

// 6. Clear array
data.length = 0;

count = 0;
for (let i = 0; i < data.length; i++) {
  if (Object.hasOwn(data, i)) {
    count++;
  }
}
console.log(data, data.length, count);

// 7. Set length to 3
data.length = 3;

count = 0;
for (let i = 0; i < data.length; i++) {
  if (Object.hasOwn(data, i)) {
    count++;
  }
}
console.log(data, data.length, count);


// Task #3

const original = [10, 20, 30, 40, 50];
const reference = original;
const copy1 = original.slice();
const copy2 = Array.from(original);

reference[0] = 100;
copy1[1] = 200;
copy2.push(60);

// Виводимо всі чотири масиви
console.log("original:", original);
console.log("reference:", reference);
console.log("copy1:", copy1);
console.log("copy2:", copy2);

// Порівняння через ==
console.log(original == reference);
console.log(original == copy1);
console.log(original == copy2);

// Порівняння через ===
console.log(original === reference);
console.log(original === copy1);
console.log(original === copy2);

reference.length = 0;

// Виводимо всі чотири масиви
console.log("original:", original);
console.log("reference:", reference);
console.log("copy1:", copy1);
console.log("copy2:", copy2);      


// Task #4

const orders = [101, 102, 103, 104, 105];

orders.push(106, 107);
console.log(orders);
console.log(orders.length);

orders.unshift(108);
console.log(orders);
console.log(orders.length);

const processedOrder = orders.shift();
console.log(processedOrder);
console.log(processedOrder.length);

orders.pop();
console.log(orders);
console.log(orders.length);

orders.splice(orders.indexOf(103), 1);
console.log(orders);
console.log(orders.length);

orders.unshift(orders.splice(orders.indexOf(105), 1)[0])
console.log(orders);
console.log(orders.length);

const firstThreeOrders = orders.slice(0, 3);
console.log(firstThreeOrders);
console.log(firstThreeOrders.length);