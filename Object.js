
// // Creating Object
// const person = {
//     name : "Sumit",
//     age : 22,
//     city : "Indore"
// };

// // Bracket Notation
// const prop = "age";
// console.log( person[prop]);

// // Modifying Properties
// person["city"] = "London";
// person.city = "Bhopal"
// console.log(person.city);

// // Adding New Properties
// person.lastName = "Lashkan";

// // Delete Properties
// delete person.age;

// console.log(person);



// // Constructor Function
//  const myCar = new Car("Toyoto" , "Ford");

//  function Car( car1 , car2){
//     this.car1 = car1;
//     this.car2 = car2;
//  }

//  console.log(myCar);


// // Combining Objects

// // 1. Spread systex(...)
// const user =  {name: "Nilesh"};
// const userDetails = { age:24 , location:"Indore" , Qualificaion: "Bachlors of Arts" };

// const getAllUserDetails = {...user , ...userDetails};
// console.log(getAllUserDetails);

// // 2. Object.assign()
// const person1 = {firstName : "Abhay" , lastName : "Gupta"};
// const person2 = {firstName : "Ritik" , lastName : "Dubey"};

// // const result = Object.assign(person1 , person2);
// // console.log(result);
// // console.log(person1);
// // console.log(person2);

// // Itreating over Object properties
// // 1. Object.keys()
//  for(const key of Object.keys(person1)){
//     console.log( key );
//  }

// // 2. Object.values()
// for(const  value of Object.values(person1)){
//     console.log(value);
//  }
 
// // 3 . Object.entries()
// for(const [key , value] of Object.entries(person1)){
//     console.log( `${key} : ${value}` );
//  }

// //  Controlling object extinsibility
// // 1. Object.freeze(user)//  Controlling object extinsibility

// const employe = { name : "Goutam" , id : 1031}
// // Object.freeze(employe);

// employe.name = "sumit"
// employe.id = 111;
// employe.role = "SDE 1"
// delete employe.id;
// console.log(employe);

// //2. Object.seal();
// // Object.seal(employe);

// //3. Object.preventExtensions();
// Object.preventExtensions(employe)

// //  How can you create an object with keys dynamically based on an array of strings?
// const names = ["sumit" , "abhay" , "ritik"];
// const id = [1,2,3];

// const detail = {};

// function createObj( names, id , detail){
// for(let i=0; i<names.length; i++){
//    detail[names[i]] = id[i]; 
// }
// }

// createObj(names , id , detail)
// console.log(detail);

// const obj1 = { name: "Alice" };
// const obj2 = obj1;
// obj2.name = "Bob";

// console.log(obj1.name); 
// console.log(obj2.name);

// console.log(obj1===obj2); // true

// const arr = [0, "", null, undefined, NaN, 1, "hello", true, false];

// console.log(arr.filter(i => i));
// console.log(0 === 0);

////Convert an array of students (e.g., ["Alice", "Bob", "Charlie"]) into an object where indices are keys.
const students = ["alice" , "Bob" , "charlie"]
// const obj = {};

// for(let i = 0; i<students.length; i++){
//     obj[i] = students[i];
// }
// console.log(obj);

// method 2
// console.log(students.reduce( (index , value, obj) =>{
//        obj[index] = value 
//            return obj ;
//     }, obj={}));