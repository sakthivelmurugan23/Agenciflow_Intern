/**
 * codingPrompts.js
//  * A file with 14 JavaScript/React coding stubs. Just the function signatures + test cases.
//  * No solutions. Ready for interview prep or coding practice.
//  */

// // 1. Filter Fibonacci numbers
// function getFibonacci(arr:number[]):number[] {
//   let fabArr=new Set<number>()
//  let a=0, b=1;

//  const max:number = Math.max(...arr);

//  while(a<=max){
//   fabArr.add(a);
//   [a,b]=[b,a+b];
//  }

//  return arr.filter(val=>fabArr.has(val))

// }
// console.log(getFibonacci([1, 4, 6, 8, 21, 22, 34])); // ➞ [1, 8, 21, 34]
// console.log(getFibonacci([4, 7, 9, 10]));            // ➞ []

// 2. Convert snake_case to PascalCase
// function toPascalCase(snake_str:string) {

//   return(
//     snake_str.trim().split("_").map((val)=>(
//       val[0].toUpperCase()+val.slice(1)
//     )).join('')
//   )

// }
// console.log(toPascalCase("hello_world"));    // "HelloWorld"
// console.log(toPascalCase("make_it_pascal")); // "MakeItPascal"

// 3. Deep check for null/undefined in nested object
// function hasDeepNull(obj:any) {
//  const value=Object.values(obj)
//  const value1=Object.values(value)

 
// }
// console.log(hasDeepNull({ a: 1, b: { c: null } })); // true
// console.log(hasDeepNull({ a: { b: { c: 0 } }, d: "ok"})); // false

// 4. Count consonants in a string
// function countConsonants(str:string) {
//    const splitted= str.toLowerCase().match(/[a-z]/g)
//    if(!splitted)return 0
// let consonants=0 
// for( let val of splitted){
//        if(!['a','e','i','o','u'].includes(val)){
//         consonants++
//              }      
//    }
//    return consonants
//   }
// console.log(countConsonants("Hello, World!")); // ➞ 7
// console.log(countConsonants("AEIOU! 123"));    // ➞ 0

// // 5. Merge two sorted arrays, remove duplicates
// function mergeSortedUnique(arr1:number[], arr2:number[]) {
//   const merged= [...arr1,...arr2]
//   const nonDupe:number[]=[]
//     for( let  val of merged){
//       if(!nonDupe.includes(val)){
//         nonDupe.push(val)
//       }
//     }     
//     return ( nonDupe.sort((a,b)=>(a-b)) )
// }
// console.log(mergeSortedUnique([1,3,5],[2,3,4,6])); // ➞ [1,2,3,4,5,6]
// console.log(mergeSortedUnique([], [1,1,2]));       // ➞ [1,2]

// // 6. Check perfect pangram: uses each letter exactly once
// function isPerfectPangram(sentence) {
//   // your implementation
// }
// // console.log(isPerfectPangram("Cwm fjord bank glyphs vext quiz.")); // ➞ true
// // console.log(isPerfectPangram("The quick brown fox jumps over the lazy dog")); // false

// // 7. Rotate 2D matrix by 90° clockwise
// function rotateMatrix90(matrix) {
//   // your implementation
// }
// // console.log(rotateMatrix90([[1,2],[3,4]]));         // ➞ [[3,1],[4,2]]
// // console.log(rotateMatrix90([[1,2,3],[4,5,6]]));     // ➞ [[4,1],[5,2],[6,3]]

// // 8. Return all longest words (tie allowed)
// function longestWords(sentence:string) {
//   let Logest=''
//   const Arr=[]
// sentence.split(" ").map((val)=>{
//   if(val.length>=Logest.length){
//     Logest=val
//   }

// })
//   Arr.push(Logest)
//    return(Arr )

// }
// console.log(longestWords("find the long words much longer"));    // ➞ ["longer"]
// console.log(longestWords("this test case has test and case")); // ➞ ["test", "case"]

// // 9. Group anagrams in a list of words
// function groupAnagrams(words:string[]) {

// let groups:Record<string,Array<string>>={}

//  for(let i=0;i<=words.length-1;i++){
//   const word=words[i] //eat
//   let masterkeys=word.split("").sort().join("") //aet
// console.log(masterkeys);

// if(groups[masterkeys]){
//   groups[masterkeys].push(word)
// }else{
//   groups[masterkeys]=[word]
// }

//  }
//  console.log(groups);

//  return Object.values(groups)

// }
// console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]));
// ➞ [ ["eat","tea","ate"], ["tan","nat"], ["bat"] ]

// 10. Return the second least frequent element
// function secondLeastFrequent(arr:number[]) {
//     const count={}
//     const nondupe:number[]=[]
//     for(let i=0;i<=arr.length-1;i++){
//       count[arr[i]]=(count[arr[i]]||0)+1
//     } 
//     const objectValues= Object.values(count)
//     const sorted=objectValues.sort()
        
//     for(let val of sorted){
//       if(!nondupe.includes(val)){
//         nondupe.push(val)
//       }
//     }

//    const secondleastvalue=nondupe[1]

//    return Object.keys(count).find((singleKey:string)=>count[singleKey]===secondleastvalue) ??null
   
//   }  
// console.log(secondLeastFrequent([1,2,2,3,3,3]));  // ➞ 1
// console.log(secondLeastFrequent([4,4,5,5,6,6]));  // ➞ null
// console.log(secondLeastFrequent([10,10,10]));     // ➞ null

// // 11. Alternate capitalize letters in each word
// function alternateCapWords(sentence:string) {
// const splittedWords = sentence.trim().split("");
    
//     return (splittedWords.map((val, index) => {
//       if (index % 2 == 0) {
//             return val.toLocaleUpperCase()
//         }else{
//             return val
//         }
      
//     }).join(""));
// }
// console.log(alternateCapWords("hello world"));      // "HeLlO WoRlD"
// console.log(alternateCapWords("evening tone"));     // "EvEnInG ToNe"

// // 12. Filter tasks due this month
// function getTasksDueThisMonth(tasks, todayDate) {
  // your implementation
// }
// // const tasksA = [
// //   { id:1, title:"A", dueDate:"2025-07-15" },
// //   { id:2, title:"B", dueDate:"2025-08-02" },H
// //   { id:3, title:"C", dueDate:"2025-08-20" },
// // ];
// // console.log(getTasksDueThisMonth(tasksA, "2025-08-05")); // ➞ [{id:2,...},{id:3,...}]

// // 13. Check if arrays have same items & counts (order ignored)
// function arraysSameWithCounts(arr1, arr2) {
//   // your implementation
// }
// // console.log(arraysSameWithCounts([1,2,2,3],[2,1,3,2])); // true
// // console.log(arraysSameWithCounts([1,2,2,2,3],[2,1,2,3])); // false

// // 14. React/Context stub: Kanban board layout (no implementation)
// const React = require("react");
// const { createContext } = React;
// const BoardContext = createContext();
// function BoardProvider({ children }) {
//   // your implementation: manage columns & cards with useReducer/useState
//   return <BoardContext.Provider value={{}}>{children}</BoardContext.Provider>;
// }
// // Component stubs without rendering logic:
// // function BoardList(){}  // shows all columns + cards
// // function NewCardForm(){} // form at "/board/new"
// // function ColumnPage({ columnId }){} // shows cards of a specific column

// // End of codingPrompts.js
