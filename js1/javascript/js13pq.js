// const num = [1, 2, 3, 4, 5];
// const result = num.map((curelem) => {
//     if (curelem % 2 == 0) {
//         return curelem * curelem;

//     }
// }).filter((curelem)=>curelem!==undefined);
// console.log(result);
const a=[1,2,3,4,5];
const rs=a.map((crval,index,array)=>{
    if(crval>3){
        return crval*3;
    }

}).filter((crval)=>crval!==undefined);    

console.log(rs);