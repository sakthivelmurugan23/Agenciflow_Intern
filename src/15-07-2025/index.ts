// // -----------------------------
// // // MODERATE LEVEL QUESTIONS
// // // -----------------------------

// // // 1. Square only prime numbers in an array
// // function squarePrimes(arr:number[]) {
// //   const prime=[]
  
// //         for(let i=0; i<arr.length; i++){
         
// //           if(arr[i]>1){
// //             let isPrime=true
// //                  for(let j=2;j<arr[i];j++){
// //                    if(arr[i]%j==0){
// //                     isPrime = false
// //                    }
// //                 }
// //                 if(isPrime){
// //                   prime.push(arr[i]*arr[i])
// //                 } else{
// //                   prime.push(arr[i])
// //                 }

// //           }
// //         }
     
// //   return prime
// // }

// // // Test cases
// // console.log("squarePrimes",squarePrimes([2, 3, 4, 5, 6, 7])); // ➞ [4, 9, 4, 25, 6, 49]
// // // console.log(squarePrimes([10, 11, 12, 13])); // ➞ [10, 121, 12, 169]

// // // 2. Capitalize each word and remove extra spaces
// // function cleanAndCapitalize(sentence:string) {
// //   return(
// //     sentence.trim().split(/\s+/).map(value=>value.charAt(0).toUpperCase()+value.slice(1).toLowerCase()).join(" ")
// //   )
// // }

// // // Test cases
// // console.log(cleanAndCapitalize("   hello   world  ")); // ➞ "Hello World"
// // console.log(cleanAndCapitalize("javascript    is   great")); // ➞ "JavaScript Is Great"

// // // 3. Return true only if all strings in the array have length > 3
// // function allStringsLong(arr:string[]) {
// //   return (
// //     arr.every((value)=>value.length>3)
// //   )
// // } 

// // // Test cases
// // console.log(allStringsLong(["apple", "banana", "cherry"])); // ➞ true
// // console.log(allStringsLong(["cat", "dog", "elephant"])); // ➞ false

// // // 4. Count the frequency of each word in a sentence (ignore case)
// // function wordFrequency(sentence:string) {

// //     const counts:Record<string,number>={}
      
// //       const splited:string[]= sentence.toLowerCase().split(" ")
// //       console.log(splited);
    
// // //       splited.forEach(value => {
           
// // //         counts[value]=(counts[value]||0)+1

// // //        });
   
// // //   return counts
// // // }

// // // // Test cases
// // // console.log(wordFrequency("The cat and the dog"));
// // // // ➞ { the: 2, cat: 1, and: 1, dog: 1 }

// // // console.log(wordFrequency("Hello hello world"));
// // // // ➞ { hello: 2, world: 1 }

// // // 5. Filter out values that are not numbers or are NaN
// // function filterValidNumbers(arr:any) {
// //   return(
    
// //    arr.filter((value)=> typeof value === "number" && !isNaN(value) )
// //   )
// // }

// // // Test cases
// // console.log(filterValidNumbers([1, "2", NaN, 3, undefined])); // ➞ [1, 3]
// // console.log(filterValidNumbers(["a", 4, null, 5, NaN])); // ➞ [4, 5]

// // // 6. Check if a sentence includes all letters from a given word (case-insensitive)
// // function includesAllLetters(sentence:string, word:string) {
// //   return(
// //     sentence.split(" ").some((singleValue)=>singleValue.toLowerCase().includes(word.toLowerCase()))
// //   )
// // }

// // // Test cases
// // console.log(includesAllLetters("The quick brown fox", "fox")); // ➞ true
// // console.log(includesAllLetters("JavaScript is fun", "script")); // ➞ true
// // console.log(includesAllLetters("React and Redux", "vue")); // ➞ false

// // // 7. Multiply even-indexed elements by their index, leave odd-indexed unchanged
// // function multiplyEvenIndex(arr:number[]) {
// //   return(
// //             arr.map((value,index)=>index%2==0? value*index:value)
// //   )}

// // // Test cases
// // console.log(multiplyEvenIndex([1, 2, 3, 4, 5])); // ➞ [0, 2, 6, 4, 20]
// // console.log(multiplyEvenIndex([10, 20, 30, 40])); // ➞ [0, 20, 60, 40]

// // // 8. Reverse each word in a sentence, preserve order
// // function reverseWords(sentence:string) {
    
// //       const words= sentence.split(" ")
// //   return  (

// //        words.map((word)=>word.split("").reverse().join("")).join(" ")
// //   )
// // }

// // // Test cases
// // console.log(reverseWords("Hello World")); // ➞ "olleH dlroW"
// // console.log(reverseWords("JavaScript is cool")); // ➞ "tpircSavaJ si looc"

// // 9. Check if at least one string is a palindrome
// // function hasPalindrome(arr:string[]) {
      
// //     const reversed=arr.map((word)=>word.split("").reverse().join(""))
// //     console.log(reversed);
    
// //   return(
// //     reversed.some((value,index)=>value===arr[index])
// //   )
// // }

// // // Test cases
// // console.log(hasPalindrome(["racecar", "hello", "world"])); // ➞ true
// // console.log(hasPalindrome(["apple", "banana",])); // ➞ false

// // 10. Count the number of vowels and consonants in a string
// // function countVowelsAndConsonants(str:string) {
// // let   vowels=0
// // let  consonants=0

// //  const splited= str.toLowerCase().split("")
 
// //        splited.map((value)=>{
// //         if(/[a-z]/.test(value)){
// //              if("aeiou".includes(value)){
// //                     vowels++
// //              }else{
// //               consonants++
// //              }
// //              }
// //        }
// //       )

// //   return({vowels,consonants}
      
// //   )
// // }

// // // Test cases
// // console.log(countVowelsAndConsonants("Hello World")); // ➞ { vowels: 3, consonants: 7 }
// // console.log(countVowelsAndConsonants("aeiou")); // ➞ { vowels: 5, consonants: 0 }

// // // 11. Filter values that are strictly boolean true/false
// // function filterStrictBooleans(arr:any[]) {
// //   return(
// //     arr.filter((value)=> typeof value==="boolean")
// //   )
// // }

// // // Test cases
// // console.log(filterStrictBooleans([true, false, "true", 1, 0])); // ➞ [true, false]
// // console.log(filterStrictBooleans([false, undefined, null, true])); // ➞ [false, true]

// // // 12. Check if a string starts and ends with the same word (case-insensitive)
// // function startsAndEndsWithSameWord(str:string) {
 
// //     const words= str.toLowerCase().split(" ")
// //       return(
// //         words[0]===words[words.length-1]
// //   )
// // }

// // // Test cases
// // console.log(startsAndEndsWithSameWord("Hello world hello")); // ➞ true
// // console.log(startsAndEndsWithSameWord("Hi there Hi")); // ➞ true
// // console.log(startsAndEndsWithSameWord("Start middle end")); // ➞ false

// // // -----------------------------
// // tBONUS: Transform TODO list with nested statuses
// // -----------------------------

// type DataType={
//    id: number,
//     title: string,
//     description:string,
//     status: { phase: string, updatedAt: string },
// }

// const todos:DataType[] = [
//   {
//     id: 1,
//     title: "Learn JS",
//     description: "Basics",
//     status: { phase: "Not Started", updatedAt: "2023-01-01" },
//   },
//   {
//     id: 2,
//     title: "Learn React",
//     description: "Components",
//     status: { phase: "Not Started", updatedAt: "2023-01-02" },
//   },
//   {
//     id: 3,
//     title: "Learn Redux",
//     description: "State Management",
//     status: { phase: "Ongoing", updatedAt: "2023-01-03" },
//   },
// ];

// // Update the status.phase of a todo by id, and update `updatedAt` to current date
// function updateTodoPhase(todos:DataType[], id:number, newPhase:string) {
//      const data=[...todos]
//      const newData=data.map((value)=>{
//       if(value.id==id){
//         return {...value,status:{phase:newPhase}}

//       }
//          return value
//      }
//     )
//     return newData
// }

// // Test cases
// console.log(updateTodoPhase(todos, 2, "Completed"));
// console.log(updateTodoPhase(todos, 1, "Ongoing"));
  

