// const isrev =(str)=>{
//     let hello="";
//     for(let char=str.length-1;char>=0;char--){
//        hello=hello + str[char];
//     }
//     return hello;
// };
// console.log(isrev("shivam singh"));


const ispalindrome =(str)=>{
    let hello="";
    for(let char=str.length-1;char>=0;char--){
       hello=hello + str[char];
    }
 if (str==hello){
    return true;
  
 }
 else{
        return false;
 }
};
console.log(ispalindrome("shivam singh"));

// if (str==hello){       
//     return true;
  
//  }
//  else{
//         return false;
//  }
//cond operator 
// str==hello? true:false;