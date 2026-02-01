//find method
 const numbers=[1,2,3,4,5,6,7,8,9];
const result=numbers.map((curelem)=>curelem*5);
console.log(result);
// const result2=result.findIndex((curelem)=>{
//     return curelem >15;
// });
// console.log(result2);
//filter 
 const result3=numbers.filter((curelem)=>{
    return curelem >4;
});
console.log(result3);
//let delte 6
// let value=6;
// const num=[1,2,3,4,6,5,6,7,8,9];
// let updatecart=num.filter((curelem)=>{
//     return curelem !==value;
// })
// console.log(updatecart);
// const a=[2,4,6,8,10,11];
// const b=a.map((cm)=>{
//     return cm%2==0;
// })
// console.log(b);
const a=[2,4,6,8,10,11];
const b=a.filter((cm)=>{
    return cm%2==0;
})
console.log(b);

