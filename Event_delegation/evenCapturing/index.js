const grandParent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

grandParent.addEventListener("click" , ()=>{
    console.log("grandParent");
}, true);

parent.addEventListener("click" , () => {
    console.log("parent ")
})

child.addEventListener("click" , ()=>{
 console.log(" child ");
},true)