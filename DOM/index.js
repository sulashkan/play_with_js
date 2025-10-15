
// ------------- Task 1------------------

// const btn = document.getElementById("input").addEventListener("click" , () => {

// const header = document.getElementById("heading");
// header.firstChild.data = "A new Heading";

// const para = document.getElementById("paragraph");
// para.textContent = "this is new first para"
// // para.innerHTML = "This text is <h1>bold</h1> and new."

// const newText = document.createTextNode("this is second para");

// const newElement = document.createElement("p");

// newElement.appendChild(newText);

// para.parentNode.appendChild(newElement)

// })

// // function handler(){
// //  const head = document.getElementById("heading");
// //  head.innerHTML = "this is head"
// // }


// --------------Task 2----------------
// const story = document.querySelector(".story");
// const setButton = document.querySelector("#btn1");

// setButton.addEventListener("click",  () => {
//     // story.textContent = "this is text in a form of story";
//     const text = document.createTextNode("Text is created on the tag of textarea") 
//     story.firstChild.data = "DGFFVFVFVVFVFVF...................."
//     // const para = document.createElement("p");
//     // para.appendChild(text);
    
// });
// const cleanButton = document.getElementById("btn2").addEventListener("click" , () => {
//     story.textContent = "";
// })


// -------------Task 3-------------
const parent = document.querySelector(".parent");
const addChild = document.getElementById("btn1").addEventListener("click", () => {

    if(parent.childNodes.length > 1){
        return ;
    }   
    const text = document.createTextNode("child");
    const newElement = document.createElement("div");
       newElement.classList.add("p");
       newElement.appendChild(text);
       parent.appendChild(newElement);
})

const removeChild = document.querySelector("#btn2").addEventListener("click" , () =>{
    const child = document.querySelector(".p");
    parent.removeChild(child);
})