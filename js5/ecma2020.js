//* ==========================================
//*    ECMAScript Features (2020) / ES11
//* =========================================

//? List of new useful features added in ES8  👇
// BigInt
// Nullish Coalescing Operator ??
// Optional Chaining Operator ?.
// promise.allSettled

//* ===================
//*  BigInt
//* ================
//? BigInt: BigInt in JavaScript is a data type used to represent and perform operations on large integers that exceed the limits of regular numbers.

//? Creating BigInts:
//? - Using the `n` suffix:
//javacsript ki limit hai int value ke liye isliye we use big int

// Using the BigInt() constructor:
// const anotherLargeNumber = BigInt("123456789012345678901234567890");
// console.log(anotherLargeNumber);
// console.log(typeof(anotherLargeNumber));

//  let maxNo=Number.MAX_SAFE_INTEGER;
//  maxNo=BigInt(maxNo);
//  let num=maxNo+10n;
//  console.log(num);
//  console.log(maxNo+10);
//* =======================================
//*  Nullish Coalescing Operator ??
//* ===================================
//? In JavaScript, the nullish coalescing operator (??) is a logical operator that provides a concise way to handle nullish (null or undefined) values. It returns its right-hand operand when its left-hand operand is null or undefined, otherwise, it returns the left-hand operand.

// let favNum = 0; // falsy
// // userfavename=favNum ||10;
// userfavename=favNum ??10;
// console.log(userfavename);
// // userFavNum = favNum || 10;
//sirf undefined hi value nahi show kar4ega baki karega 

//* =======================================
//*  Optional Chaining Operator (?.)
//* ===================================
//? It provides a concise way to access properties of an object without worrying about the existence of intermediate properties. It's particularly useful when working with nested objects or accessing properties of objects that may be null or undefined.

// const person = {
//   name: "John",
//   address: {
//     city: "newyork",
//     zipCode: 12345,
//   },
// };

//? Accessing nested properties without optional chaining
// const city=person.address?person.address.city:"unknown ";
// console.log(city);
//? with optional chaining
// const city=person.address?.city??"unknown ";
// console.log(city);
//? One more example
// The optional chaining operator can be chained multiple times to access deeply nested properties:
 const person={
name:"john",
address:{
    city:"new york",
    zipcode:12345,
    coordinates:{
        latitude:40,
        longitude:45
    },
},

 };
 const lik=person.address?.latitude??"not present";
 console.log(lik);
//* =======================================
//*  Promise.allSettled()
//* ===================================
//? We will cover later in our Promises section part of the video and you gonna love that part.