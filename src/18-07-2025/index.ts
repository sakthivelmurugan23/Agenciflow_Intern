// // 1. Return all numbers in an array that are perfect squares
// function getPerfectSquares(arr:number[]) {
//      const PerfectSquares=[]
//     for( let i=0; i<arr.length; i++){
//         const  num  = arr[i]
//         const sqrt=Math.sqrt(num)
//         if(Number.isInteger(sqrt)){
//           PerfectSquares.push(num)
//         }
//     }
//   return  PerfectSquares
// }

// // Test cases
// console.log(getPerfectSquares([1, 2, 3, 4, 9, 16, 20])); // ➞ [1, 4, 9, 16]
// console.log(getPerfectSquares([2, 5, 7, 10])); // ➞ []

// 2. Convert a sentence to camelCase
// function toCamelCase(sentence:string) {
//   const splited= sentence.toLowerCase().split(" ")
// return(
//          splited.map((word, index)=>{
          
//           if(index===0){
//             return word
//           }else{
//             return  word[0].toUpperCase()+word.slice(1,word.length)
//           }
//          })).join("")

//     }
// // Test cases
// console.log(toCamelCase("hello world from js")); // ➞ "helloWorldFromJs"
// console.log(toCamelCase("convert this sentence")); // ➞ "convertThisSentence"

// // 3. Check if all items in an array are numbers
// function allNumbers(arr:(number|string)[]) { 
//   return(   
//          arr.every((Number)=>typeof Number=="number")
// )
// }

// // Test cases
// console.log(allNumbers([1, 2, 3])); // ➞ true
// console.log(allNumbers([1, "2", 3])); // ➞ false

// // 4. Count how many times each letter (a-z) appears in a string (case-insensitive)
// function letterFrequency(str:string) {
//         const count:Record<string,number>={}
//      const  lCased= str.toLowerCase().split('')
//               for( let alpha  of  lCased){
//                 count[alpha]=(count[alpha]|0)+1
//               }
//      return count
// }

// // Test cases
// console.log(letterFrequency("aAAbBC")); // ➞ { a:3, b:2, c:1 }
// console.log(letterFrequency("xyzXYZ")); // ➞ { x:2, y:2, z:2 }

// 5. Remove duplicate strings from an array
// function removeDuplicateStrings(arr:string[]) {
//   let  count:string[]=[]
//     for (  let i=0; i<arr.length; i++){
//       const word= arr[i]
//       if (!count.includes(word)){
//           // count.push(word)
//           count = [...count , word]
//       }
//     }
//     return count

// }

// // Test cases
// console.log(removeDuplicateStrings(["a", "b", "a", "c"])); // ➞ ["a", "b", "c"]
// console.log(removeDuplicateStrings(["x", "x", "x"])); // ➞ ["x"]

// 6. Return true if a string has more digits than letters
// function moreDigitsThanLetters(str:string) {

//        let letters:string[]=[]
//        let digits:string[]=[]
           
//         str.split("").map((value)=>{
//           if(Number(value)== value){
//               digits=[...digits,...value]
//           }else{
//             letters.push(value)
//           }
//         })
//   return digits.length>letters.length
// }

// // Test cases
// console.log(moreDigitsThanLetters("abc12345")); // ➞ true
// console.log(moreDigitsThanLetters("ab1c2")); // ➞ false

// // 7. Rotate elements in an array n times to the right
// function rotateRight(arr:number[], n:number) {
// const len=arr.length-n

//   return(
//         arr.slice(-n).concat(arr.slice(0,len))
//   )
// }

// // Test cases
// console.log(rotateRight([1, 2, 3, 4], 1)); // ➞ [4, 1, 2, 3]
// console.log(rotateRight([10, 20, 30], 2)); // ➞ [20, 30, 10]

// // 8. Return an array with the length of each word in a sentence
// function wordLengths(sentence:string) {
//  const splited= sentence.split(" ")
//  let wordLength:number[]=[]

//    splited.map((value)=>{
//            let count=value.length
//             wordLength.push(count)  
//  })
//             return wordLength
// }
// // Test cases
// console.log(wordLengths("JS is fun")); // ➞ [2, 2, 3]
// console.log(wordLengths("Hello world")); // ➞ [5, 5]

// 9. Check if an array has any negative numbers
// function hasNegatives(arr:number[]) {
//   return(
//     arr.some((num)=>(
//             num<0) ) )}
// // Test cases
// console.log(hasNegatives([1, 2, -3, 4])); // ➞ true
// console.log(hasNegatives([1, 2, 3])); // ➞ false

// 10. Find the longest word in a sentence
// function longestWord(sentence:string) {
//   let longest=''
//    const splited=  sentence.split(' ')
//       for(let word of splited){
//         if(word.length>longest.length){
//           longest=word
//         }
//       }
//   return(longest)
// }
// // Test cases
// console.log(longestWord("The quick brown fox")); // ➞ "quick"
// console.log(longestWord("JavaScript is awesome")); // ➞ "JavaScript"

// // 11. Capitalize the last word of a sentence
// function capitalizeLastWord(sentence:string) {
//   const splited=     sentence.split(" ")
//   return(
//        splited.map((value,index)=>{
//          if (index==splited.length-1){
//                return value[0].toUpperCase()+value.slice(1)
//          }else{
//           return value
//          }          
//        })).join(" ")      
//        }
// // Test cases
// // console.log(capitalizeLastWord("this is the end")); // ➞ "this is the End"
// // console.log(capitalizeLastWord("hello world")); // ➞ "hello World"

// // 12. Find and return all todos that match a specific status.phase
//  type DataType1={
//     id: number,
//     title: string,
//     status: { phase: string, updatedAt:string },
//  }
   
// function filterTodosByPhase(todos:DataType1[], phase:string) {
//      const data=[...todos]  
//      const newData=data.find((value)=>{
//       if(value.status.phase==phase){
//         return value
//       }
//      })
// return newData

// }

// // Sample todos
// const todos3 = [
//   {
//     id: 1,
//     title: "HTML",
//     status: { phase: "Completed", updatedAt: "2023-01-01" },
//   },
//   {
//     id: 2,
//     title: "CSS",
//     status: { phase: "Ongoing", updatedAt: "2023-01-02" },
//   },
//   { id: 3, title: "JS", status: { phase: "Ongoing", updatedAt: "2023-01-03" } },
// ];
// const todos4 = [
//   {
//     id: 1,
//     title: "HTML4",
//     status: { phase: "Completed", updatedAt: "2023-01-01" },
//   },
//   {
//     id: 2,
//     title: "CSS4",
//     status: { phase: "Ongoing", updatedAt: "2023-01-02" },
//   },
//   { id: 3, title: "JS4", status: { phase: "Ongoing", updatedAt: "2023-01-03" } },
// ];

// // Test cases
// console.log(filterTodosByPhase(todos3, "Ongoing")); // ➞ [ { id: 2, ... }, { id: 3, ... } ]
// console.log(filterTodosByPhase(todos4, "Completed")); // ➞ [ { id: 1, ... } ]
