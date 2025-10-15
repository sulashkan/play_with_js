const students = [
  { name: "Alice", score: 85 },
  { name: "Bob", score: 92 },
  { name: "Charlie", score: 78 },
  { name: "David", score: 95 },
  { name: "Eve", score: 60 }
];

// 1. Filter students who scored more than 80

 const score = students.filter( n => n.score > 80).reduce((arr , curr) => arr + curr.score , 0);
 console.log(score);



// 2. Map their scores to a new array
const score1 = students.map( n => n.score );
console.log(score1);

// 3. Reduce the scores to find the sum of scores
const score2 = students.reduce( (acc , curr) => acc + curr.score , 0);
console.log(score2);


const arr = [1,3,5,7,8,2,9,6];

console.log(arr.filter( i => i%2  === 0).reduce( (acc , curr) =>  acc + curr , 0));

const duplicateElements = [1, 2, 2, 3, 4, 4, 5];
 
 console.log( duplicateElements.filter( (item , index) => duplicateElements.indexOf(item) === index))