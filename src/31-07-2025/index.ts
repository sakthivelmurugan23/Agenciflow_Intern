// // 1. Return odd numbers that are also prime
// function getOddPrimes(arr:number[]) {
//   const nonprime:number[]=[]
//   const prime:number[]=[]
//   const odd=arr.filter((value)=>(
//     value%2!==0
//   ))
//   for(let num of odd){
//     let isPrime:boolean=true
//   for(let i=2;i<=Math.sqrt(num);i++){
//     if(num===1){
//       nonprime.push(num)
//     }
//     if(num%i==0){
//       isPrime=false;
//       break;
//     }
//   }
//   if(isPrime){
//     prime.push(num)
//   }
// }
// return prime
// }

// // Test cases
// console.log("[2, 3, 4, 5, 7, 9, 11]",getOddPrimes([2, 3, 4, 5, 7, 9, 11])); // ➞ [3, 5, 7, 11]
// console.log("[1, 4, 6, 8, 10]",getOddPrimes([1, 4, 6, 8, 10])); // ➞ []

// // 2. Convert a sentence to camelCase
// function toCamelCase(sentence:string) {
//   return(
//     sentence.split(" ").map((value,index)=>{
//       if(index===0){
//         return value
//       }else{
//         return value[0].toUpperCase()+value.slice(1)
//       }
//     }).join('')
//   )
// }
// // Test cases
// console.log(toCamelCase("hello world from js")); // ➞ "helloWorldFromJs"
// console.log(toCamelCase("make this camel")); // ➞ "makeThisCamel"

// // 3. Check if any value in an object is null or undefined
// function hasNullOrUndefined(obj:Record<string,null>) {
//     const Arr:Array<any>= Object.values(obj)
// return(
//   Arr.some((value)=>
//   !value ? true :false
//   )
// )
// }
// // Test cases
// console.log(hasNullOrUndefined({ a: 1, b: null })); // ➞ true
// console.log(hasNullOrUndefined({ x: 10, y: "hello" })); // ➞ false

// // 4. Count how many vowels are in a string (case-insensitive)
// function countVowels(str:string) {
//   const vowels:string[]=["A","E","I","O","U"]
//   let isVowels=0
//     str.toUpperCase().trim().split("").map((val)=>{
//       if(vowels.includes(val)){
//         isVowels++
//       }      
//     })
//   return(
//     isVowels
//   )
  
// }
// // Test cases
// console.log(countVowels("Hello World")); // ➞ 3
// console.log(countVowels("AEIOU")); // ➞ 5

// 5. Merge two arrays and remove duplicates
// function mergeUnique(arr1:number[], arr2:number[]) {
//   const Merged=[...arr1,...arr2]
//   const result:any[]=[]

//   Merged.map((value)=>{
//     if(!result.includes(value)){
//       result.push(value)
//     }
//   }) 
//   return result 
// }
// // Test cases
// console.log(mergeUnique([1, 2], [2, 3])); // ➞ [1, 2, 3]
// console.log(mergeUnique([4, 5], [5, 6, 4])); // ➞ [4, 5, 6]

// // 6. Check if a string is a palindrome (ignore case and spaces)
// function isCleanPalindrome(str:string) {
//  const string1=str.split(' ').join("").toLowerCase()
//  const string2=string1.split('').reverse().join('').toLowerCase() 
//  return (
//   string1==string2
//  )
// }
// // Test cases
// console.log(isCleanPalindrome("Race car")); // ➞ true
// console.log(isCleanPalindrome("hello")); // ➞ false

// 7. Transpose a 2D matrix
// function transposeMatrix(matrix:any) {
//   return(
//     matrix.map((val)=>(
//       val[0]
//     ))
//   )
// }
// // Test cases
// console.log(
//   transposeMatrix([
//     [1, 2],
//     [3, 4],
//   ])
// ); // ➞ [[1, 3], [2, 4]]
// console.log(transposeMatrix([
//   [1], 
//   [2], 
//   [3]])); // ➞ [[1, 2, 3]]

// // 8. Return the longest word in a string
// function longestWord(sentence:string) {
//   let longest=''
//     sentence.split(" ").map((value,index)=>{
//       if(index===0){
//         longest=value
//       }if(value.length>longest.length){
//         longest=value
//       }
//     })
//     return(
//       longest
//     )
  
// }
// // Test cases
// console.log(longestWord("find the longest word")); // ➞ "longest"
// console.log(longestWord("tiny words only")); // ➞ "words"

// // 9. Check if two words are anagrams
// function areAnagrams(word1:string, word2:string) {
// return(
//   word2.toLowerCase().split("").sort().join("")===word1.toLowerCase().split("").sort().join("")
// )}
// // Test cases
// console.log(areAnagrams("listen", "silent")); // ➞ true
// console.log(areAnagrams("hello", "world")); // ➞ false

// // 10. Find the number with the second highest frequency
// function secondMostFrequent(arr:number[]) {
//   const count:Record<string,number>={}
//  for(let num of arr){
//    count[num]=(count[num]||0)+1
//  }
//  const arrangedCountValues=(Object.values(count) as Array<number>).sort((a,b)=>a-b)
//  const result = Object.keys(count).find((single)=>count[single]===arrangedCountValues[arrangedCountValues.length-2])
//  return result
// }
// // Test cases
// console.log(secondMostFrequent([1, 1, 2, 2, 2, 3, 3])); // ➞ 1
// console.log(secondMostFrequent([4, 4, 4, 5, 5, 6])); // ➞ 5

// // 11. Capitalize every second word in a sentence
// function capitalizeEverySecondWord(sentence:string) {
// return(
//     sentence.split(" ").map((value,index)=>{
//       if(index===1){
//        return value[0].toUpperCase()+value.slice(1)
//       }else{
//        return value
//       }
//     }).join(' ')
// )
// }
// // Test cases
// console.log(capitalizeEverySecondWord("this is a test sentence")); // ➞ "this Is a Test sentence"
// console.log(capitalizeEverySecondWord("capitalize only some words")); // ➞ "capitalize Only some Words"

// 12. Find tasks due today from a list
//  type DataType2={
//       id: number, title: string, dueDate:string
//   }
// function getTasksDueToday(tasks:DataType2[], todayDate:string) {
//   const data=[...tasks]
//   const newdata=data.filter((val)=>{
//     if(val.dueDate==todayDate){
//           return val 
//     }
//   })
//   return newdata
// }
// // Sample tasks
// const tasks = [
//   { id: 1, title: "Task A", dueDate: "2025-07-31" },
//   { id: 2, title: "Task B", dueDate: "2025-08-01" },
//   { id: 3, title: "Task C", dueDate: "2025-07-31" },
// ];
// console.log(getTasksDueToday(tasks, "2025-07-31"))
// ➞ getTasksDueToday(tasks, "2025-07-31") ➞ [{ id: 1, ... }, { id: 3, ... }]

// // 13. Check if two arrays contain the same elements (order doesn’t matter)
// function arraysEqual(arr1:number[], arr2:number[]) {
//   if(!(arr1.length===arr2.length)){
//     return false
//   }
//   const newArr1=arr1.sort((a,b)=>a-b)
//   const newArr2=arr2.sort((a,b)=>a-b)
//   return newArr1.every((singleValue,index)=>singleValue===newArr2[index])
// }
// // Test cases
// console.log(arraysEqual([1, 2, 3], [3, 2, 1])); // ➞ true
// console.log(arraysEqual([1, 2], [1])); // ➞ false

// // 14. Create a React Native Project: Team Management Dashboard
// // Features:
// // - Use Context API to store and manage team members
// - Each member has { id, name, role, activeProject, status }
// - Routes:
//   - "/" → list members
//   - "/add" → add a new member
//   - "/projects/:projectId" → show all members in that project
// - Bonus:
//   - Filter by role (e.g., Developer, Designer)
//   - Persist data using async storage
