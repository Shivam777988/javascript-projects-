//while loop
let userInput;
let positiveNumber;
do{
    
   userInput=prompt("enetr any positive number");
    positiveNumber=parseFloat(userInput);

}while(isNaN(positiveNumber)||positiveNumber<0);
console.log("you enterd a valid positive number :::",positiveNumber);