
setTimeout(function(){
    myfunction("sumit")
} , 1000);

function myfunction(str){
    console.log(str);
} 

// setInterval(intervalFunction , 60000);

function intervalFunction(){
    let d = new Date();
    console.log(d.getHours() + " : " + d.getMinutes() + " : " + d.getSeconds());
}

const promises = new Promise((resolve , reject) => {
    // resolve("ok");
    reject("err");
}).then(res => console.log(res))
  .catch( error => console.log(error));

// console.log(promises);

async function func(){
    const data = await 
}


