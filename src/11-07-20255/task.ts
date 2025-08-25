// // 1. Double all odd numbers, leave even numbers unchanged
// function doubleOddNumbers(arr:number[]) {
//     return(
//            arr.map((value)=>value%2!==0 ? value*2 : value)
//     )

// }

// // Test cases
// console.log(doubleOddNumbers([1, 2, 3, 4, 5])); // ➞ [2, 2, 6, 4, 10]
// console.log(doubleOddNumbers([10, 11, 12, 13])); // ➞ [10, 22, 12, 26]
//-------------------------------------------------------------------------------------------------------------->
// 2. Capitalize only the first letter of each name
// function capitalizeFirstLetter(names:string[]) {
//   return(
//     names.map((value)=>value[0].toUpperCase()+value.slice(1))
//   )
 
// }

// // Test cases
// console.log(capitalizeFirstLetter(["alice", "bOB", "CHARLIE"])); // ➞ ["Alice", "Bob", "Charlie"]
// console.log(capitalizeFirstLetter(["john", "MARK"])); // ➞ ["John", "Mark"]
//-------------------------------------------------------------------------------------------------------------->

// 3. Check if all numbers in the array are even
// function allEven(numbers:number[]){
//     return(
//         numbers.every((valu
// e)=>value%2==0)
//     )
// }

// // Test cases
// console.log(allEven([2, 4, 6, 8])); // ➞ true
// console.log(allEven([1, 2, 4])); // ➞ false
//-------------------------------------------------------------------------------------------------------------->

// // 4. Count how many times each string appears in an array
// function countOccurrences(arr:string[]) {

//     const count:Record<string,number>={}
//     // for(let key of arr){
//     //     count[key]=(count[key]||0)+1;
//     // }

//     arr.map((singleValue)=>{
//         count[singleValue]=(count[singleValue]||0)+1;
//     })

//  return count
// }

// // Test cases
// console.log(countOccurrences(["apple", "banana", "apple", "apple", "banana", "cherry"]));
// ➞ { apple: 3, banana: 2, cherry: 1 }

// console.log(countOccurrences(["dog", "cat", "dog", "dog", "cat"]));
// // ➞ { dog: 3, cat: 2 }
// -------------------------------------------------------------------------------------------------------------->
// 5. Filter out all non-string values from an array
// function filterStringsOnly(arr:any[]) {
//     return(
//         arr.filter((value)=>typeof value==="string")
//     )
// }

// // Test cases
// console.log(filterStringsOnly(["apple", 1, null, "banana", true])); // ➞ ["apple", "banana"]
// console.log(filterStringsOnly([123, "hello", false, "world"])); // ➞ ["hello", "world"]
// -------------------------------------------------------------------------------------------------------------->
// 6. Check if a sentence contains a given word (case-insensitive)
// function containsWord(sentence:string, word:string) {

//     return(
//         sentence.toLowerCase().includes(word.toLowerCase())
//     )
// }

// // Test cases
// console.log(containsWord("The quick brown fox", "quick")); // ➞ true
// console.log(containsWord("Jumped over the lazy dog", "LAZY")); // ➞ true
// console.log(containsWord("Hello world", "bye")); // ➞ false
