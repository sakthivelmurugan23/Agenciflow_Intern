// -----------------------------
// ORIGINAL QUESTIONS
// -----------------------------

// // 1. Double all odd numbers, leave even numbers unchanged
// function doubleOddNumbers(arr:number[]) {

//   return(
//   arr.map((value)=>value%2!==0? value*2:value)
//   )
// }

// // Test cases
// console.log(doubleOddNumbers([1, 2, 3, 4, 5])); // ➞ [2, 2, 6, 4, 10] // -----------------------------clear

// console.log(doubleOddNumbers([10, 11, 12, 13])); // ➞ [10, 22, 12, 26]

// // 2. Capitalize only the first letter of each name
// function capitalizeFirstLetter(names:string[]) {
//   return(
    
//          names.map((value)=>value[0].toUpperCase()+value.slice(1).toLowerCase())
//   )

// }

// // Test cases
// console.log(capitalizeFirstLetter(["alice", "bOB", "CHARLIE"])); // ➞ ["Alice", "Bob", "Charlie"]
// console.log(capitalizeFirstLetter(["john", "MARK"])); // ➞ ["John", "Mark"] -----------------------------clear


// // 3. Check if all numbers in the array are even
// function allEven(numbers:number[]) {
//   return(
//     numbers.every((value)=>value%2==0)
//   )
// }

// // Test cases
// console.log(allEven([2, 4, 6, 8])); // ➞ true
// console.log(allEven([1, 2, 4])); // ➞ false

// // 4. Count how many times each string appears in an array
// function countOccurrences(arr:string[]) {
     
//   const count:Record<string,number>={
//   }
  
//   arr.forEach((value)=>{
//     count[value]=(count[value]||0)+1
//   })


//     return count
// }

// // Test cases
// console.log(
//   countOccurrences(["apple", "banana", "apple", "apple", "banana", "cherry"])
// );
// // ➞ { apple: 3, banana: 2, cherry: 1 }

// console.log(countOccurrences(["dog", "cat", "dog", "dog", "cat"]));
// // ➞ { dog: 3, cat: 2 }

// // 5. Filter out all non-string values from an array
// function filterStringsOnly(arr:any[]) {
//   return(
//     arr.filter((value)=>typeof value=="string")

//   )
// }

// // Test cases
// console.log(filterStringsOnly(["apple", 1, null, "banana", true])); // ➞ ["apple", "banana"]
// console.log(filterStringsOnly([123, "hello", false, "world"])); // ➞ ["hello", "world"]

// 6. Check if a sentence contains a given word (case-insensitive)
// function containsWord(sentence:string, word:string) {

//   return(
//     sentence.toLowerCase().includes(word.toLowerCase())
//   )
// }

// // Test cases
// console.log(containsWord("The quick brown fox", "quick")); // ➞ true
// console.log(containsWord("Jumped over the lazy dog", "LAZY")); // ➞ true
// console.log(containsWord("Hello world", "bye")); // ➞ false

// -----------------------------
// NEW QUESTIONS
// -----------------------------

// // 7. Triple all even numbers, leave odd numbers unchanged
// function tripleEvenNumbers(arr:number[]) {
//   return(
//     arr.map((value)=>value%2==0?value*3:value)
//   )
// }

// // Test cases
// console.log(tripleEvenNumbers([1, 2, 3, 4, 5])); // ➞ [1, 6, 3, 12, 5]
// console.log(tripleEvenNumbers([6, 7, 8, 9])); // ➞ [18, 7, 24, 9]

// 8. Capitalize every word in a sentence
// function capitalizeWords(sentence:string) {
//   return(
//     sentence.split(" ").map((value)=>value[0].toUpperCase()+value.slice(1).toLowerCase()).join(" ")
//   )
// }

// // Test cases
// console.log(capitalizeWords("hello world")); // ➞ "Hello World"
// console.log(capitalizeWords("javaScript is fun")); // ➞ "JavaScript Is Fun"

// // 9. Check if at least one number in the array is odd
// function hasOddNumber(arr:number[]) {
//   return(
//     arr.some((value)=>value%2!==0)
//   )
// }

// // Test cases
// console.log(hasOddNumber([2, 4, 6])); // ➞ false
// console.log(hasOddNumber([2, 3, 4])); // ➞ true

// 10. Count how many event and odd numbers are in the array
// function countEvenOdd(arr:number[]) {
  
//   let even=0
//   let odd=0
//   arr.forEach((value)=>{
//       if(value%2==0){
//         even++
//       }else{
//        odd++
//       }

//   }) 
//    return {even,odd}
// }
 

// // Test cases
// console.log(countEvenOdd([1, 2, 3, 4, 5])); // ➞ { even: 2, odd: 3 }
// console.log(countEvenOdd([2, 4, 6, 8])); // ➞ { even: 4, odd: 0 }

// // 11. Filter only boolean values from the array
// function filterBooleans(arr:any[]) {
//   return(
//     arr.filter((value)=>typeof value === "boolean")
//   )
// }

// // Test cases
// console.log(filterBooleans([true, "false", false, 0, "true"])); // ➞ [true, false]
// console.log(filterBooleans(["yes", true, null, false])); // ➞ [true, false]

// // 12. Check if a string ends with a given word (case-insensitive)
function endsWithWord(str:string, word:string) {
  return(
  str.toLowerCase().includes(word.toLowerCase())
)}

// Test cases
console.log(endsWithWord("Hello world", "WORLD")); // ➞ true
console.log(endsWithWord("Hello there", "hi")); // ➞ false
console.log(endsWithWord("Hello there", "Hello")); // ➞ false

// // -----------------------------
// BONUS: Update the status of a TODO
//  item
// -----------------------------
type DataType ={
  id: number,
    title: string,
    description: string,
    status: string,

}
const todos :DataType[]= [
  {
    id: 1,
    title: "Learn JS",
    description: "Basics",
    status: "Not Yet Started",
  },
  {
    id: 2,
    title: "Learn React",
    description: "Components",
    status: "Not Yet Started",
  },
  {
    id: 3,
    title: "Learn Redux",
    description: "State Management",
    status: "Ongoing",
  },
];

// Update the status of a todo item by id
// function updateTodoStatus(todos:DataType[], id:number, newStatus:string) {
//   let data=[...todos]
//   let newData=data.map((val)=>{
//     if(val.id===id){
//       return{...val,status:newStatus}
//     }
//     return val
//   })
//      return( newData  
//      )


// }

// Test cases
// console.log(updateTodoStatus(todos, 2, "Completed"));
/*
Expected:
[
  { id: 1, title: 'Learn JS', description: 'Basics', status: 'Not Yet Started' },
  { id: 2, title: 'Learn React', description: 'Components', status: 'Completed' },
  { id: 3, title: 'Learn Redux', description: 'State Management', status: 'Ongoing' }
]
*/

// console.log(updateTodoStatus(todos, 1, "Ongoing"))
