// // // 1. Return the square of only odd numbers in an array
// // function squareOddNumbers(arr: number[]) {
// //     return(
// //         arr.filter((value)=>{


            
// //             if(value%2!==0){
// //              return value
// //             }
// //         }).map((x)=>(
// //             x*x
// //         ))
// //     )
// // }

// // // Test cases
// // console.log(squareOddNumbers([1, 2, 3, 4, 5])); // ➞ [1, 9, 25]
// // console.log(squareOddNumbers([2, 4, 6])); // ➞ []

// // 2. Convert snake_case string to camelCase
// // function snakeToCamel(snake: string) {
// //     return(
// //         snake.split("_").map((value,index)=>{
// //             if(index==0){
// //                     return  value.toLowerCase()
// //             }else{
// //                 return value[0].toUpperCase()+value.slice(1)
// //             }
// //         }).join("")
// //     )

// // }

// // // Test cases
// // console.log(snakeToCamel("hello_world")); // ➞ "helloWorld"
// // console.log(snakeToCamel("convert_this_string")); // ➞ "convertThisString"

// // // 3. Return true if an array contains only strings
// // function allStrings(arr: (string | number | boolean)[]) {
// //   return(
// //     arr.every((value)=>typeof value=="string")
// //   )
// // }

// // // Test cases
// // console.log(allStrings(["a", "b", "c"])); // ➞ true
// // console.log(allStrings(["a", 1, "c"])); // ➞ false

// // // 4. Count how many consonants are in a string
// // function countConsonants(str: string) {
// //     let vowels=0
// //     let consonants=0
 
// //     str.split('').map((value)=>{
// //         if("aeiou".includes(value)){
// //                vowels++
// //         }else{
// //             consonants++
// //         }
// //     })
// //     return consonants
    
 
// // }

// // // Test cases
// // console.log(countConsonants("hello")); // ➞ 3
// // console.log(countConsonants("aeiou")); // ➞ 0

// // // 5. Remove duplicate numbers from an array without using Set
// // function removeDuplicateNumbers(arr: number[]) {
// //       let dupe:number[]=[]
// //          arr.map((value)=>{
// //             if(!dupe.includes(value))[
// //               dupe=[...dupe,value]
// //             ]
// //          })
// //          return dupe
// // }
// // // Test cases
// // console.log(removeDuplicateNumbers([1, 2, 2, 3, 1])); // ➞ [1, 2, 3]
// // // console.log(removeDuplicateNumbers([4, 4, 4, 4])); // ➞ [4]

// // // 6. Return true if a string contains equal number of vowels and consonants
// // function equalVowelsAndConsonants(str: string) {

// //     let vowels=0
// //     let consonants=0
 
// //     str.split("").map((value)=>{
// //         if("aeiou".includes(value)){
// //   vowels++
// //         }else{
// //             consonants++
// //         }
// //     })
// //  return consonants==vowels
// // }

// // // Test cases
// // console.log(equalVowelsAndConsonants("book")); // ➞ true
// // console.log(equalVowelsAndConsonants("code")); // ➞ false

// // // 7. Rotate array elements to the left by n positions
// // function rotateLeft(arr: number[], n: number) {

// //     return (
// //         arr.slice(n).concat(arr.slice(0,n))
    
// //      )
// // }

// // // Test cases
// // console.log(rotateLeft([1, 2, 3, 4], 1)); // ➞ [2, 3, 4, 1]
// // console.log(rotateLeft([10, 20, 30], 2)); // ➞ [30, 10, 20]

// // // 8. Return the longest word's length in a sentence
// // function longestWordLength(sentence: string) {
// //     let longest=""
// //     sentence.split(' ').map((value)=>{
// //         if(longest.length<value.length){
// //             longest=value
// //         }
// //     })
// // return longest.length
// // }

// // // Test cases
// // console.log(longestWordLength("JS is fun")); // ➞ 3
// // // console.log(longestWordLength("React and JavaScript")); // ➞ 10

// // // 9. Retrn all positive numbers from an array
// // function getPositives(arr: number[]) {
// //     return(
// //     arr.filter((value)=>{
// //         if(value>=1)
// //             return value
// //     }))
// // }

// // // Test cases
// // console.log(getPositives([-1, 2, -3, 4,1])); // ➞ [2, 4]
// // console.log(getPositives([-5, -10, 0])); // ➞ [0]

// // 10. Capitalize first and last letters of each word
// // function capitalizeFirstAndLast(sentence: string) {
// //     return(
// //         sentence.split(" ").map((value,index)=>(
// //             value[0].toUpperCase()+value.slice(1,value.length-1)+value.slice(-1).toUpperCase()
// //         ))
// //     )

// // }

// // // Test cases
// // console.log(capitalizeFirstAndLast("hello world")); // ➞ "HellO WorlD"
// // console.log(capitalizeFirstAndLast("js is fun")); // ➞ "Js IS FuN"

// // 11. Count how many times each word appears in a sentence
// // function wordFrequency(sentence: string) {
// //     let count:Record<string,number>={}
   
// //         sentence.split(" ").map((value)=>{
// //                 count[value]=(count[value]|0)+1
// //         })
// //    return count

// // }

// // // Test cases
// // console.log(wordFrequency("the cat and the hat")); // ➞ { the:2, cat:1, and:1, hat:1 }
// // console.log(wordFrequency("one two two three three three")); // ➞ { one:1, two:2, three:3 }

// // 12. Find and return todos updated before a specific date
// type DataType2 = {
//   id: number,
//   title: string,
//   status: { phase: string, updatedAt: string },
// }

// function getOldTodos(todos: DataType2[], beforeDate: string) {

//         const data=[...todos]
//         const newData=data.filter((value)=>{
//             if(value.status.updatedAt<beforeDate){
//                 return value
//             }
//         })
//   return newData

// }

// // Sample Data
// const todos6 = [
//   { id: 1, title: "HTML", status: { phase: "Completed", updatedAt: "2022-12-31" }},
//   { id: 2, title: "CSS", status: { phase: "Ongoing", updatedAt: "2023-01-15" }},
//   { id: 3, title: "JS", status: { phase: "Ongoing", updatedAt: "2023-02-01" }},
// ];

// // Test cases
// console.log(getOldTodos(todos6, "2023-01-01")); // ➞ [ { id:1, ... } ]
// console.log(getOldTodos(todos6, "2023-03-01")); // ➞ [ { id:1, ... }, { id:2, ... }, { id:3, ... } ]
