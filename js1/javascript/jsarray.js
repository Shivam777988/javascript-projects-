const  months=["jan","march","april","june","july"];
// months.splice(months.length,0,"dec");
// console.log(months);
// console.log(months.splice(months.length,0,"dec"));
//to delete march and add March at ist place 
// const indexupdate=months.indexOf("march");
// months.splice(indexupdate,1,"March");
// console.log(months);
//delete june from this array 
const indexupdate=months.indexOf("june");
months.splice(indexupdate,1);
console.log(months);
