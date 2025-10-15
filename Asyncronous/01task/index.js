
console.log("start");

setTimeout( () => {
    console.log("timer");
} , 0)


const Promises = new Promise( (resolve , reject) => {
    resolve("Promise resolved")

}).then( res => console.log(res));

try{
    fetch('https://jsonplaceholder.typicode.com/todos/1')
     .then((res) => res.json())
     .then(data => console.log(data));
}catch(err){
    console.log("Error")
}

async function getData(){
    const data  = await fetch('https://jsonplaceholder.typicode.com/todos/3');
    const res = await data.json();
    console.log(res);
}

getData();