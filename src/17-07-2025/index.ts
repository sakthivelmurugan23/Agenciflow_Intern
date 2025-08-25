// // // 1. Return all numbers in an array that are multiples of both 3 and 5
// // function getMultiplesOf3And5(arr:number[]) {
// //   let result:number[]=[]
// //    arr.map((value)=>{
// //     if(value%5==0){
// //       if(value%3==0){
// //         result.push(value)
// //   }
// //  }})
// //   return result
// // }

// // // Test cases
// // console.log(getMultiplesOf3And5([1, 3, 5, 15, 30, 45])); // ➞ [15, 30, 45]
// // console.log(getMultiplesOf3And5([2, 6, 10, 33])); // ➞ []

// // 2. Convert a sentence to Title Case (first letter capitalized)
// function toTitleCase(sentence:string) {
//   return(
//     sentence.trim().split(" ").map((word)=>word.slice(0,word.length-2)+word.toUpperCase().slice(word.length-3)).join(" ")
//   )
// }
// // Test cases
// console.log(toTitleCase("hello world from js")); // ➞ "Hello World From Js"
// console.log(toTitleCase("  capitalize each word ")); // ➞ "Capitalize Each Word"



// // // 3. Check if all values in an array are strings
// // function allStrings(arr:(string|number)[]) {
// //   return(
// //     arr.every((value)=>typeof value=="string")
// //   )
// // }

// // // Test cases
// // console.log(allStrings(["a", "b", "c"])); // ➞ true
// // console.log(allStrings(["a", 2, "c"])); // ➞ false


// // // 4. Count how many times each vowel appears in a string (case-insensitive)
// // function vowelCount(str:string) {
// //    let  splited= str.toLowerCase().split("")

// //    const strvowels:string[]=[]
// //    const counts={ "a":0,    "e":0,  "i":0,   "o":0,    "u":0 }
// //      for( let letters of splited){
// //       if("aeiou".includes(letters)){
// //         strvowels.push(letters)
// //       }
// //      }
// //        for (let value of strvowels){
// //              counts[value]=(counts[value]|0)+1
// //        }            
// //     return counts
// // }

// // // Test cases
// // console.log(vowelCount("Hello World")); // ➞ { a:0, e:1, i:0, o:2, u:0 }
// // console.log(vowelCount("Education")); // ➞ { a:1, e:1, i:1, o:1, u:1 }

// // // 5. Remove duplicate numbers from an array
// // function removeDuplicateNumbers(arr:number[]) {
// //   const dupe= new Set([...arr])
// //   return(
// //     [...dupe]
// //   )
// // }

// // // Test cases
// // console.log(removeDuplicateNumbers([1, 2, 2, 3, 1])); // ➞ [1, 2, 3]
// // console.log(removeDuplicateNumbers([4, 4, 4, 4])); // ➞ [4]

// // // 6. Return true if a string contains equal number of uppercase and lowercase letters
// // function equalCaseCount(str:string) {

// //      const splited= str.split("")
// //          let lowercase=0
// //          let uppercase=0


// //     splited.map((value)=>{
// //       if(value==value.toLowerCase()){
// //             lowercase++
// //       }else{
// //         uppercase++
// //       }
// //     })
// //     return(lowercase==uppercase)

// //   }


// // // Test cases
// // console.log(equalCaseCount("aAbB")); // ➞ true
// // console.log(equalCaseCount("aABbC")); // ➞ false

// // 7. Rotate elements in an array n times to the left
// // function rotateLeft(arr:number[], n:number) {
// //    const k=n-arr.length
// // arr.length
// //   return(
// //   arr.slice(n).concat(arr.slice(0,k))
// //   )
// // }

// // // Test cases
// // console.log(rotateLeft([1, 2, 3, 4, 5], 2)); // ➞ [3, 4, 5, 1, 2]
// // console.log(rotateLeft([10, 20, 30], 1)); // ➞ [20, 30, 10]

// // // 8. Return an array with the first letter of each word in a sentence
// // function firstLetters(sentence:string) {
// //   return(
// //    sentence.split(" ").map((value)=>value[0])

// //   )
// // }

// // // Test cases
// // console.log(firstLetters("JavaScript is awesome")); // ➞ ["J", "i", "a"]
// // console.log(firstLetters("keep it simple")); // ➞ ["k", "i", "s"]

// // // 9. Check if an array has any repeated values
// // function hasDuplicates(arr:(string|number)[]) {
// //    const count={}
// //    arr.map((value)=>{
// //        count[value]=(count[value]|0)+1
// //    }
// //   ) 
// //   console.log(count)
// //   return(
// //   (Object.values(count).includes(2))
// //   )
// // }
// // // Test cases
// // console.log(hasDuplicates([1, 2, 3, 4])); // ➞ false
// // console.log(hasDuplicates(["a", "b", "a"])); // ➞ true

// // 10. Find the shortest word in a sentence
// // function shortestWord(sentence:string) {

//   //""
//   //First word ah shortest store pannikanum
//   //Adha vachu vera words ah compare pannanum
   
// //   let shortest=""
// //       sentence.split(' ').map((word,index)=>{
// //         if(index===0){
// //              shortest= word  
// //         }
// //      else if(word.length<shortest.length){
// //         shortest=word
// //       }
// //     })
// //   return(
// //     shortest
// //   )
// // }

// // // Test cases
// // console.log(shortestWord("The quick brown fox")); // ➞ "The"
// // console.log(shortestWord("JavaScript is powerful")); // ➞ "is"

// // // 11. Capitalize only the first word of a sentence
// // function capitalizeFirstWord(sentence:string) {
// //   return(
// //         sentence.split(" ").map(( value,index)=>{
// //           if(index===0){
// //            return value[0].toUpperCase()+value.slice(1)
// //           }else{
// //            return   value
// //           }
// //         }).join(" ")
// //   )
// // }

// // // Test cases
// // console.log(capitalizeFirstWord("hello world.")); // ➞ "Hello world."
// // console.log(capitalizeFirstWord("this is fine.")); // ➞ "This is fine."

// // 12. Find and return the first todo with a specific status.phase
// // type DataType={
// //       id:number,
// //     title: string,
// //     status: { phase: string, updatedAt: string },

// // }
// // function findTodoByPhase(todos:DataType[], phase:string) {
// //   const data=[...todos]
// //   const newdata=data.find((value)=>{
// //     if(value.status.phase===phase){
// //            return  value
// //     }
// //   })
// // return newdata
// // }

// // // Sample todos
// // const todos2 = [
// //   {
// //     id: 1,
// //     title: "HTML",
// //     status: { phase: "Completed", updatedAt: "2023-01-01" },
// //   },
// //   {
// //     id: 2,
// //     title: "CSS",
// //     status: { phase: "Ongoing", updatedAt: "2023-01-02" },
// //   },
// //   {
// //     id: 3,
// //     title: "JavaScript",
// //     status: { phase: "Not Started", updatedAt: "2023-01-03" },
// //   },
// //   {
// //     id: 4,
// //     title: "Typescript",
// //     status: { phase: "Ongoing", updatedAt: "2023-01-02" },
// //   },
// // ];

// // // Test cases
// // console.log(findTodoByPhase(todos2, "Ongoing")); // ➞ { id: 2, title: "CSS", ... }
// // console.log(findTodoByPhase(todos2, "Completed")); // ➞ { id: 1, title: "HTML", ... }
