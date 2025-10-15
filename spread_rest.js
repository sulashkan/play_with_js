// Spread Operator

let str = "Sumit";
console.log(...str);

const arr = [1,2,3,4,5];
console.log([...arr]);

const obj = {a: 1, b:2};
const copy = {...obj}
copy.a = 10
console.log(obj); // false


const arr1 = [1,2,3];
const arr2 = [6,7,8,9,0];
console.log([...arr1 , ...arr2]);


// largest elements in array
function maxElements(arr1){
    return Math.max(...arr1)
}
console.log(maxElements(arr1));

// sum of elements using spread 
function sum(a ,b ,c){
    return  a + b + c;
}
console.log(sum(...arr1));

// -------------->Rest Operator<-----------------
function convertIntoArray(firstElement , secondElement , ...remainElements){
    console.log(firstElement);
    console.log(secondElement);
    console.log(remainElements);
}
convertIntoArray(1,3,5,6);

const [first , second , ...remain]  = [2,4,6,7,8,9,0];
console.log(first);
console.log(second);
console.log(remain);


const person = {
  name: 'Alice',
  age: 30,
  city: 'New York'
};

const {age , ...restInfo} = person;
console.log(age, restInfo);

