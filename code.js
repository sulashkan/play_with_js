
// const a = 4;
// {
// let a = 3;
//  console.log(a);
// }
// console.log(a);


// valiables -> let , const, var

// Arithmetic -> + , -, / , * , %

// Assignment -> 

 // -------- logical AND operator ---------
//  let x = true;
// let y = x &&= 1;
// console.log(y);

// let x = 2;
// let y = x ||= 10;
// console.log(y);


// -------if Conditions-----
// let age = 18;

// if (age >= 18){
//    console.log("old enough");  
// }else{
//     console.log("too young");
// }

// ------ternary operator-------
// age > 18 ? console.log("old enough") : console.log("too young");

// ------- For Loop ------
// for(let i=0; i<10; i++){
// //    if (i == 7) break;
//     console.log(i);
// }


// -------- Function-------
// function x(){
//     return console.log(5*6);
// }
// x();

// ---------Arrow funciton---------
// const  y = (a , b) => console.log( a + b);
// console.log(y(5,6));


// -----------object-----------------
// const person = {
//     firstName : "sumit",
//     lastName : "lashkan",
//     age : "23",
//     fullName : function() {
//     return this.firstName + " " + this.lastName;
//   }
// }
// console.log(person.fullName());

// const x = new Object({
//     color : "red",
//     font : "italic",
// })

// console.log(x.color);


// const arr = [1,2,3,4,5,6,7,8,9,10];

// const x = arr.filter( nums => nums%2 == 0);
// console.log(x);


// ----------Array Methods---------
// 1. toString
// const fruits = ["Banana" , "Apple" , "Mango" , "Orange" , "Papaya"];

// const list = fruits.toString();
// const index = fruits.at(2);
// const join = fruits.join(" * ");
// fruits.pop();
// fruits.push("kiwi")
// let x = fruits.shift();// return element that is removed
// console.log(x);
// let y = fruits.unshift("Govava") // return new length of array
// console.log(y);
// fruits.copyWithin(3,1);
// console.log(fruits);


// function reverseString(str){
//     let result = "";
//     for(let i = str.length-1; i>=0; i--){
//         result += str[i];
//     }
//   return console.log(result);
// }

// reverseString("sumit")

// ----------Date--------
// const date = new Date();
// console.log(date);

// let x = 7 + "sumit";
// console.log( typeof x);
// console.log(x)
console.log( typeof ("2" + 3)); 




// function text(){
//     const input = document.getElementById("text");
//     console.log(input.value);
// }

// const input = document.getElementById("text");
//  const para = document.createElement('p')
// input.addEventListener( "input" , () => {
   
//     para.textContent = input.value;
//     console.log(input.value);
// })

//  console.log(input.parentNode);
//  input.parentNode.appendChild(para);

 
    

// const names = [ "Alex" , "Sam"]
// const changeInNames = names.map( function(name){
//    return name.toUpperCase();
// })
// console.log(changeInNames);



// Write a function that takes an object and returns an array of its keys.
const obj = {
               a:1,
               b:2
            };

const arr = [];
function converter(x){
  for(const [key , value] of Object.entries(x)){
    console.log( `${key} : ${value}` );
    arr.push(key);
    // arr.push(value);
 }
}

// for(const [key , value] of Object.entries(person1)){
//     console.log( `${key} : ${value}` );
//  }
converter(obj);
console.log(arr);