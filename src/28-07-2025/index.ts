import { isAccessor } from "typescript";

// // 1. Return numbers that are both perfect squares and even
// function getEvenPerfectSquares(arr:number[]) {
//     const result:number[]=[]
//     arr.filter((value)=>{
//         if(Number.isInteger(Math.sqrt(value))){
//             if(value%2==0){
//                      result.push(value)
//             }
//         }
//     })
//    return result
// }
// // Test cases
// console.log(getEvenPerfectSquares([1, 4, 9, 16, 36, 49])); // ➞ [4, 16, 36]
// console.log(getEvenPerfectSquares([3, 5, 25])); // ➞ []

// // 2. Convert a sentence to PascalCase (no extra whitespace allowed)
// function toPascalCase(sentence:string) {
//     return(
//         sentence.split)(" ").map((value)=>(
//             value[0].toUpperCase()+value.slice(1)
//         )).join('')
//     )
// }
// // Test cases
// console.log(toPascalCase("hello world from js")); // ➞ "HelloWorldFromJs"
// console.log(toPascalCase("convert this now")); // ➞ "ConvertThisNow"

// // 3. Check if all values in an object are finite numbers
// function allValuesAreNumbers(obj) {
//     return Object.values(obj).every(value=>Number.isFinite(value))
// }
// // Test cases
// console.log(allValuesAreNumbers({ a: 1, b: 2.5, c: 0 })); // ➞ true
// console.log(allValuesAreNumbers({ a: 1, b: "2", c: NaN })); // ➞ false

// 4. Count unique letters in a string (case-insensitive, ignore digits/spaces)
// function uniqueLetterCount(str:string) {
//     const alpha:string[]=[]
//     const count={}
//         str.toLowerCase().split("").map((value)=>{
//             if(value*0!==0){
//                   alpha.push(value)        }    }
//     )
//         for( let val of alpha){
//             count[val]=(count[val]|0)+1
//         } 
//         return Object.keys(count).length          
// }
// // Test cases
// console.log(uniqueLetterCount("AaBbCcDd")); // ➞ 4
// console.log(uniqueLetterCount("abc123abc")); // ➞ 3

// // 5. Return the intersection of two arrays (no duplicates in result)
// function arrayIntersection(arr1:number[], arr2:number[]) {
// //   const combo=[...arr1,...arr2]
// //   const Array:number[]=[]
// //   const Array1:number[]=[]
// //         combo.map((value)=>{
// //             if(!Array.includes(value)){
// //                 Array.push(value)
// //             }else{
// //                 Array1.push(value)
// //             }
// //         })
// //     return Array1

//     //return arr1.filter((singleValue)=>arr2.includes(singleValue))

// }
// // Test cases
// console.log(arrayIntersection([1, 2, 3], [2, 3, 4])); // ➞ [2, 3]
// console.log(arrayIntersection([5, 6], [7, 8])); // ➞ []

// // 6. Return true if a string contains more uppercase than lowercase letters
// function moreUppercaseThanLowercase(str:string) {
//     let small=0
//     let large=0

//         str.split("").map((value)=>{
//             if(value.toLowerCase()===value){
//                 small++
//             }else{
//                 large++
//             }
//         })
//         return large>=small
// }
// // Test cases
// console.log(moreUppercaseThanLowercase("ABCdef")); // ➞ true
// console.log(moreUppercaseThanLowercase("abC")); // ➞ false

// // 7. Rotate a 2D matrix 90 degrees clockwise
// function rotateMatrix(matrix:[number[],number[]]) {
//     const Array:number[]=[]
//     const Array1:number[]=[]

//         matrix.map((singleArray)=>{
//             singleArray.map((singleValue,index)=>{
//                 if(index===0){
//                     Array.push(singleValue)
//                 }else{
//                     Array1.push(singleValue)
//                 }
//             })
//         })
//     return [Array.reverse(),Array1.reverse()]
// }
// // Test cases
// console.log(
//   rotateMatrix([
//     [1, 2],
//     [3, 4],
//   ])
// ); // ➞ [[3,1],[4,2]]

// // 8. Return the longest increasing sequence in an array
// function longestIncreasingSubsequence(arr:number[]) {

// }
// // Test cases
// console.log(longestIncreasingSubsequence([1, 2, 1, 2, 3])); // ➞ [1, 2, 3]
// console.log(longestIncreasingSubsequence([5, 4, 3])); // ➞ [5]

// // 9. Return true if at least two words in a sentence start with the same letter
// function hasDuplicateStartLetters(sentence:string) {
//  const count:Record<string,number>={}

//  const arr=   sentence.split(" ").map((value)=>(value[0]))
//  for(let val of arr){
// count[val]=(count[val]|0)+1
//  }
// return Object.values(count)>2
// }
// // Test cases
// console.log(hasDuplicateStartLetters("big blue balloon")); // ➞ true
// console.log(hasDuplicateStartLetters("green apple mango")); // ➞ false

// // 10. Find the most frequent number in an array
// function mostFrequentNumber(arr:number[]) {
//     const count:Record<string,number>={}
//     for(let val of arr){
//         count[val]=(count[val]|0)+1
//     }
//     let frequent:number
//     Object.keys(count).map((countKeys,index)=>{
//         if(index===0){
//             frequent=Number(countKeys)
//             return
//         }
//         if(count[frequent]<count[countKeys]){
//             frequent=Number(countKeys)
//         }
//     })
//     return frequent 
// }
// // Test cases
// console.log(mostFrequentNumber([1, 2, 2, 3, 3, 3, 4])); // ➞ 3
// console.log(mostFrequentNumber([7, 7, 8, 8, 9])); // ➞ 7

// 11. Capitalize every word except the first and last
// function capitalizeMiddleWords(sentence:string) {
//     const splittedSentence=sentence.split(" ")
//  return(
//             splittedSentence.map((val,index)=>{  
//             if(index==0||index === splittedSentence.length-1 ){
//                return  val
//             }else{
//                 return val[0].toUpperCase().concat(val.slice(1))
//             }
//         }  
//     ).join(' ')
//  )
// }
// // Test cases
// console.log(capitalizeMiddleWords("this is a test sentence")); // ➞ "this Is A Test sentence"
// console.log(capitalizeMiddleWords("only three words")); // ➞ "only Three words"

// // 12. Find todos with the latest updatedAt date
// type DataType1={
//     id: number,
//     title: string,
//     status: { phase: string, updatedAt: string}}

// function getLatestTodos(todos:DataType1[]) {
//     let latest:DataType1
//           const data=[...todos]
//           const newData=data.map((value,index)=>{
//             if(index===0){
//                 latest=value
//                 return
//             }
//             if(value.status.updatedAt>latest.status.updatedAt){
//                 latest=value
//             }
//           })
//           console.log(latest)
//           return newData
// }
// // Sample todos
// const todos4 = [
//   {
//     id: 1,
//     title: "A",
//     status: { phase: "Completed", updatedAt: "2023-01-01" },
//   },
//   { id: 2, title: "B", status: { phase: "Ongoing", updatedAt: "2023-06-12" } },
//   { id: 3, title: "C", status: { phase: "Ongoing", updatedAt: "2023-06-12" } },
//   { id: 4, title: "D", status: { phase: "Ongoing", updatedAt: "2023-05-01" } },
// ];


// console.log(getLatestTodos(todos4));

// ➞ [{ id: 2, ... }, { id: 3, ... }]

// // 14. Create a React Native Project: Team Management Dashboard
// // Features:
// // - Use Context API to store and manage team members
// // - Each member has { id, name, role, activeProject, status }
// // - Routes:
// //   - "/" → list members
// //   - "/add" → add a new member
// //   - "/projects/:projectId" → show all members in that project
// // - Bonus:se
// //   - Filter by role (e.g., Developer, Designer)
// //   - Persist data using async storage
