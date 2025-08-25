// // // -----------------------------
// // // MODERATE LEVEL QUESTIONS – SET 2
// // // -----------------------------


// // // 1. Return all numbers in an array that are perfect squares
// // function getPerfectSquares(arr:number[]) { 
// //     const PerfectSquares=[]
// //    for( let i=0; i<arr.length; i++){
// //     const num =arr[i]
// //  const sqrt=Math.sqrt(num)
// //  if(Number.isInteger(sqrt)){
// //   PerfectSquares.push(num)
// //  }
// //   }
// // return PerfectSquares
// // }

// // // Test cases
// // console.log(getPerfectSquares([1, 2, 4, 5, 9, 16, 18])); // ➞ [1, 4, 9, 16]
// // console.log(getPerfectSquares([3, 10, 25, 30])); // ➞ [25]

// // // 2. Convert a sentence to camelCase (ignore punctuation)
// // function toCamelCase(sentence:string) {
// //   return(
// //     //Sentence a split pannanum space vachu result array va varum
// //     //andha array va map panni first index kkum mattum appadiyae return panniruuvom or lower case kku maathiruvoom
// //     //Matha value ah first letter ah mattum slice panni capital aakitu micha letters oda join panniruvom
// //     //Result array ah varum adha join panna mudinjuchu

// //     sentence.toLowerCase().trim().split(" ").map((value,index)=>{
// //       if(index===0){
// //         return value
// //       }
// //       return value[0].toUpperCase()+value.slice(1)
// //     }).join("")
// //   )
// // }

// // // Test cases
// // console.log(toCamelCase("hello world from JS ghvxxhj d")); // ➞ "helloWorldFromJs"
// // console.log(toCamelCase("  convert this string ")); // ➞ "convertThisString"

// // // 3. Check if all elements in an array are numbers
// // function allNumbers(arr:(number|string)[]) {
// //   return(
// //     arr.every((value)=>typeof value==="number")
// //   )
// // }

// // // Test cases
// // console.log(allNumbers([1, 2, 3, 4])); // ➞ true
// // console.log(allNumbers([1, "2", 3])); // ➞ false

// // // 4. Count how many times each character appears (ignore spaces and case)
// // function charFrequency(str:string) {
// //   let splited=str.trim(/\s+/).toLowerCase().split('')
// //   const counts:Record<string,number>={}
// //   for(let letter of splited){
// //      counts[letter]=(counts[letter]|0)+1

// //   }
// //   return counts
// // }

// // // Test cases
// // console.log(charFrequency("Hello World")); // ➞ { h:1, e:1, l:3, o:2, w:1, r:1, d:1 }
// // console.log(charFrequency("Aa Bb")); // ➞ { a:2, b:2 }

// // 5. Remove duplicate strings from an array (case-insensitive)
// // function removeDuplicateStrings(arr:string[]) {

// //     const  lCased=arr.map((word)=>word.toLowerCase())

// //         const noDupe= new Set([...lCased])
// //   return noDupe
// // }

// // // Test cases
// // console.log(removeDuplicateStrings(["apple", "Apple", "banana", "BANANA"])); // ➞ ["apple", "banana"]
// // console.log(removeDuplicateStrings(["Hello", "world", "hello"])); // ➞ ["Hello", "world"]

// // // 6. Return true if a string contains equal number of vowels and consonants
// // function equalVowelsAndConsonants(str:string) {
// //   if(!(str.length%2==0))return false

// //    const splited=  str.split("")
// //   let  vowels=0
// //   let consonants=0
    
// //        for (let letter of splited){
// //         if("aeiou".includes(letter)){
// //           vowels++

// //         }else{
// //           consonants++
// //         }
// //        }

// // return  vowels===consonants
// // }

// // // Test cases
// // console.log(equalVowelsAndConsonants("abcde")); // ➞ false
// // console.log(equalVowelsAndConsonants("aeioxyzm")); // ➞ true

// // // 7. Rotate elements in an array n times to the right
// // function rotateRight(arr:number[], num:number) {
  
// //    const len=arr.length-num

// //   return(
// //               arr.slice(-num).concat(arr.slice(0,len))
// //   )

// // }

// // // Test cases
// // console.log(rotateRight([1, 2, 3, 4, 5], 2)); // ➞ [4, 5, 1, 2, 3]
// // console.log(rotateRight([10, 20, 30], 1)); // ➞ [30, 10, 20]

// // // 8. Return an array with lengths of each word in a sentence
// // function wordLengths(sentence:string) {
// //   return(
// //     sentence.split(" ").map((val)=>val.length)
// //   )

// // }

// // // Test cases
// // console.log(wordLengths("Hello world")); // ➞ [5, 5]
// // console.log(wordLengths("JS is fun")); // ➞ [2, 2, 3]

// // // 9. Check if all elements in an array of strings are unique
// // function areStringsUnique(arr:string[]) {


// //   const counts:Record<string,number>={}
// //   for(let keys of arr){
// //     counts[keys]=(counts[keys]|0)+1
// //   }
// // return !(Object.values(counts).includes(2))
      

// // }

// // // Test cas es
// // console.log(areStringsUnique(["apple", "banana", "cherry",])); // ➞ true
// // console.log(areStringsUnique(["apple", "banana", "apple"])); // ➞ false

// // // 10. Find the longest word in a sentence
// // function longestWord(sentence:string) {
// //        const    Arr=sentence.split(" ")
        
// //        let longest=""
// //        for (let words of Arr){
// //         if (words.length> longest.length){
// //           longest=words

// //         }
// //        }
// //   return(
// //     longest
// //   )
// // }

// // // Test cases
// // console.log(longestWord("The quick brown fox")); // ➞ "quick"
// // console.log(longestWord("JavaScript is powerful")); // ➞ "JavaScript"

// // // 11. Capitalize the first letter of each sentence in a paragraph
// // function capitalizeSentences(paragraph:string) {
// //   return(
// //        paragraph.split(/()/) 
// //   )
// // }



// // Test cases
// // console.log(capitalizeSentences("hello. how are you? i am fine.")); // ➞ "Hello. How are you? I am fine."
// // console.log(capitalizeSentences("this is good! really good.")); // ➞ "This is good! Really good."

//  // 12. Todo sum

//   type DataTypea={
//         id: number,
//     title: string,
//     description: string,
//     status: { phase: string, updatedAt: string },

//   }
// const todoss:DataTypea[] = [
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

// // // // Update the status.phase of a todo by id, and update `updatedAt` to current date
//  function updateTodoPhase(todoss:DataType[], id:number, newPhase:string) {
//      const todayDate= new Date().toISOString()
//              const data=[...todoss]
//              const newdata=data.map((value)=>{
//                    if(value.id===id){
//                     return{ ...value,status:{phase:newPhase,updatedAt:todayDate}}
//                    }
//                    return value
//              })
//              return newdata
//  }

// // Test cases
// console.log(updateTodoPhase(todoss, 2, "Completed"));
// console.log(updateTodoPhase(todoss, 1, "Ongoing"));
