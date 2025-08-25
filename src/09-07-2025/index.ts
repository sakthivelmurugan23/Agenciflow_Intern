// function getEvenNumbers(arr:number[]) {
//   // Return only even numbers
//   return (
//     arr.filter((value)=>value%2==0)
//   )
// }
// // Example test cases
// console.log("getEvenNumbers",getEvenNumbers([1, 2, 3, 4, 5, 6]));         // ➞ [2, 4, 6]
// console.log("getEvenNumbers",getEvenNumbers([11, 14, 17, 22, 25]));       // ➞ [14, 22]                                        ----------> completed 

// function capitalizeNames(arr:string[]) {
//   // Return all names in UPPERCASE
//   return (
//     arr.map((value)=>value.toUpperCase())
//   )
// }

// console.log("capitalizeNames",capitalizeNames(["alice", "bob", "charlie"]));   // ➞ ["ALICE", "BOB", "CHARLIE"]
// console.log("capitalizeNames",capitalizeNames(["john", "mark"]));              // ➞ ["JOHN", "MARK"]                          ----------> completed 

// function hasHighScore(scores:number[]) {
//   // Return true if any number > 100
//   return(
//     scores.some((value)=>value>100)
//   )
// }

// // Test cases
// console.log("hasHighScore",hasHighScore([80, 99, 120]));    // ➞ true
// console.log("hasHighScore",hasHighScore([20, 50, 70]));     // ➞ false                                                    ----------> completed 

// function allAreStrings(arr:(number|string)[]) {
//   // Return true if all elements are strings
//   return(
//     arr.every((x)=>typeof x==="string"    )
//   )
// }

// // Test cases
// console.log("allAreStrings",allAreStrings(["pen", "book", "notebook"]));      // ➞ true
// console.log("allAreStrings",allAreStrings(["apple", 42, "banana"]));          // ➞ false                                    ----------> completed 

// function removeFalsy(arr:any[]) {
//   // Return only truthy values
//   return(
//     arr.filter((value)=> value)
//   )
// }

// // Test cases
// console.log("removeFalsy",removeFalsy([0, "apple", "", undefined, "banana", null, "cherry"]));  
// // ➞ ["apple", "banana", "cherry"]

// console.log("removeFalsy",removeFalsy([false, true, "yes", 0, NaN, "no"])); 
// // ➞ [true, "yes", "no"]

// function truthyChecker(value:any) {
// if(value){
//   return "Truthy"
// }
//   return "Falsy"

// }

// // Test cases
// console.log("truthyChecker",truthyChecker("hello"));      // ➞ "Truthy"
// console.log("truthyChecker",truthyChecker(""));           // ➞ "Falsy"
// console.log("truthyChecker",truthyChecker(undefined));    // ➞ "Falsy"