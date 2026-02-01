// let text="my 'name' is \''shivam\''";
// console.log(text);
//index of method 
// let text="shivam singh";
// console.log(text.indexOf("s",4));//idhar isne 4 se star hokar ist s ignore kar diya isliye sidhaq firse 7 output aaya
//last indexof method
//  let text="shivam singh is good person singh shivam";
//  console.log(text.lastIndexOf("singh",15));

// match():
// let text="shivam singh is good person  shivam";
// let result=text.match(/shivam/g);// g for all occurences
// console.log(result);


//match all():
let text="shivam singh is good person  shivam";
let match=text.matchAll(/shivam/g);
//  console.log(...match);
// console.log(match);
// for (let item of match) {
//     console.log(item[0]);
   
    
// };