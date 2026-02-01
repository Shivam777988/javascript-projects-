//for loop 
//for prime numbers till 12
var num=12;
var isPrime=true;

for (var i=2;i<num;i++) 
{
    if(num% i== 0){
       isPrime=false;
       break;
       

    }
  
    
}
if(isPrime){
    console.log("the nuber us not prime");
}
else{
    console.log("the num is not prime")
}