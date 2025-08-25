// 1. Write a function that returns only the odd numbers from the given array.
// function getOddNumbers(arr:number[]) {
//   // Return only odd numbers
//   return(
//     arr.filter((value)=>value%2!==0)
//   )

// }

// // Example test cases
// console.log(getOddNumbers([1, 2, 3, 4, 5, 6])); // ➞ [1, 3, 5]
// console.log(getOddNumbers([10, 13, 15, 18])); // ➞ [13, 15]

// // 2. Write a function that converts all names in the array to lowercase.
// function lowercaseNames(arr:string[]) {
//   // Return all names in lowercase
//   return(
//     arr.map((value)=>value.toLocaleLowerCase())
//   )
// }

// // Example test cases
// console.log(lowercaseNames(["ALICE", "BOB", "CHARLIE"])); // ➞ ["alice", "bob", "charlie"]
// console.log(lowercaseNames(["JOHN", "MARK"])); // ➞ ["john", "mark"]

// // 3. Write a function that returns true if any number in the array is negative.
// function containsNegative(numbers:number[]) {
//   // Return true if any number is less than 0
//   return(
//     numbers.some((value)=>value<0)
//   )
// }

// // Test casesfilter
// console.log(containsNegative([3, -1, 5, 7])); // ➞ true
// console.log(containsNegative([10, 20, 30])); // ➞ false

// // 4. Write a function that returns true only if all elements in the array are numbers.
// function allAreNumbers(arr:Array<string|number>) {
//   // Return true if all elements are numbers
//   return(
//     arr.every((value)=>typeof value== "number")
//   )
// }

// // Test cases
// console.log(allAreNumbers([1, 2, 3, 4])); // ➞ true
// console.log(allAreNumbers([1, "2", 3])); // ➞ false

// // 5. Write a function that removes all null values from the array.
// function filterNullValues(arr:Array<string|null>) {
//   // Return array without any null values
//   return(
//     arr.filter((value)=>value)
//   )
// }

// // Test cases
// console.log(filterNullValues([null, "apple", null, "banana"])); // ➞ ["apple", "banana"]
// console.log(filterNullValues(["cherry", null, "mango"])); // ➞ ["cherry", "mango"]

// // 6. Write a function that checks if a string is empty. Return "Empty" if it is, otherwise return "Not Empty".
function isEmptyString(value:string) {
  // Return "Empty" if string is empty, else "Not Empty"
  // if (value) {
  //   return " Not Empty"
  // }
  //   else{
  //     " Empty"
  //   }
    
    
    return(
    value?"Not Empty":"Empty"
  )

}

// // Test cases
console.log(isEmptyString("")); // ➞ "Empty"
console.log(isEmptyString("hello")); // ➞ "Not Empty"
