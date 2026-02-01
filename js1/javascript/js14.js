let text = "shivam singh";
let strarr = Array.from(text);

let strfilter = strarr.filter((curelem, index) => {
    return `${curelem}:${index}` });

console.log(strfilter);
// let text = "shivam singh";
// let strarr = Array.from(text);

// let strfilter = strarr.map((curelem, index) => {
//     return `${curelem}:${index}` });

// console.log(strfilter);

