// // 1. Double all odd numbers, leave even numbers unchanged
// function doubleOddNumbers(arr) {
//   return arr.map(num => (num % 2 !== 0 ? num * 2 : num));
// }

// // Test cases
// console.log(doubleOddNumbers([1, 2, 3, 4, 5])); // ➞ [2, 2, 6, 4, 10]
// console.log(doubleOddNumbers([10, 11, 12, 13])); // ➞ [10, 22, 12, 26]

// // 2. Capitalize only the first letter of each name
// function capitalizeFirstLetter(names) {
//   return names.map(name =>
//     name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
//   );
// }

// // Test cases
// console.log(capitalizeFirstLetter(["alice", "bOB", "CHARLIE"])); // ➞ ["Alice", "Bob", "Charlie"]
// console.log(capitalizeFirstLetter(["john", "MARK"])); // ➞ ["John", "Mark"]

// // 3. Check if all numbers in the array are even
// function allEven(numbers) {
//   return numbers.every(num => num % 2 === 0);
// }

// // Test cases
// console.log(allEven([2, 4, 6, 8])); // ➞ true
// console.log(allEven([1, 2, 4])); // ➞ false

// // 4. Count how many times each string appears in an array
// function countOccurrences(arr) {
//   const counts = {};
//   arr.forEach(item => {
//     counts[item] = (counts[item] || 0) + 1;
//   });
//   return counts;
// }

// // Test cases
// console.log(countOccurrences(["apple", "banana", "apple", "apple", "banana", "cherry"]));
// // ➞ { apple: 3, banana: 2, cherry: 1 }

// console.log(countOccurrences(["dog", "cat", "dog", "dog", "cat"]));
// // ➞ { dog: 3, cat: 2 }

// // 5. Filter out all non-string values from an array
// function filterStringsOnly(arr) {
//   return arr.filter(item => typeof item === "string");
// }

// // Test cases
// console.log(filterStringsOnly(["apple", 1, null, "banana", true])); // ➞ ["apple", "banana"]
// console.log(filterStringsOnly([123, "hello", false, "world"])); // ➞ ["hello", "world"]

// // 6. Check if a sentence contains a given word (case-insensitive)
// function containsWord(sentence, word) {
//   return sentence.toLowerCase().includes(word.toLowerCase());
// }

// // Test cases
// console.log(containsWord("The quick brown fox", "quick")); // ➞ true
// console.log(containsWord("Jumped over the lazy dog", "LAZY")); // ➞ true
// console.log(containsWord("Hello world", "bye")); // ➞ false
