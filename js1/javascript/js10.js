//array 
// for of
// let array=[1,2,3,4,5,6];
// for(let i of array){
//     console.log(i);
// }

// for each loop
let array1=[1,2,3,4,5,6];
array1.forEach((curelem,index,arr)=>{
    console.log(`${curelem},${index} ,${arr}`);

});
// let array=[1,2,3,4,5,6];
//  const myforeach=array.map((curelem,index,arr)=>{
//     console.log(`${curelem} ${index}`);

// });
// console.log(myforeach);
//in for each loop cv our current value, index will be our index currently and array will be printed and we returned it but it will show undefined causre
//return is specific for that block only  but in case of map returned statement will printed 

// let array = [1, 2, 3, 4, 5, 6];
// const myforeach = array.map((cv, index, arr) => {
//     return `${cv} ${index}`;

// });
// console.log(myforeach);
// console.log(array);

// simple for each loop example
// let array1 = [1, 2, 3, 4, 5, 6];
// array1.forEach((cv,index,array)=>{
//     console.log(array);

// });

// let array = [1, 2, 3, 4, 5, 6];
// const myforeach=array.map((cv,index,arr)=>{
// return `${cv} ${index}`;

// });
// console.log(myforeach);
