// console.log("a".charCodeAt(0));
// console.log("b".charCodeAt(0));

// for(let char=97;char<=122;char++)
// {
//     console.log(String.fromCharCode(char));
// }
//check all vowrels are present or not
// const check=(str)=>{
//     const vowels="aeiou";
//     for(let char of vowels){
//         // console.log(str.includes(char));
//         if(!str.includes(char)){
//           return false;
//         }
//     }
//     return true;
// }
// console.log(check("i am shivam singh from varanasi"));
// const countvowels=(str)=>{
//     const vowels="aeiou";
//     let count=0;
//     for(let char of str){
//         // console.log(str.includes(char));
//         if(vowels.includes(char)){
//           count++;
    
//         }
//         console.log(vowels.includes(char));
//     }
 
//     return count;
// };

// console.log(countvowels("iamshivam a e i o usingh from varanasi"));//string ki help se dekha ki hare ek elemnt present hai ki nahi
// console.log(vowels.includes(char));
//pangram check all abcd letters any number of times
const pan = (str) => {
  let inputArr = str.split("");
  const values = inputArr.filter((curElem) => 
     curElem.charCodeAt() >= "a".charCodeAt() && curElem.charCodeAt() <= "z".charCodeAt()
  );
  // console.log(values);
  return[...new Set(values)].length===26;

};

console.log(pan("The quick brown fox jumps over the lazy dog"));

