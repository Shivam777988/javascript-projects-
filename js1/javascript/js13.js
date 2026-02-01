const num=[1,2,4,3,6,5,6,7,4,8,9];
num.sort((a,b)=>{
    if(a>b)return 1;
    if(b>a)return -1;
});
console.log(num);
//descenfding mei to order change kardo -1 se 1;