const num=[1,2,3,4,6,5,6,7,8,9];
let uniqueValues=num.filter((curelem,index,arr)=>{
    //  console.log(index);

    //  console.log(num[index]);
    
    // console.log(arr.indexOf(curelem));
     return num.indexOf(curelem)==index;

});
console.log(uniqueValues);