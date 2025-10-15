const input = document.getElementById("input");
const btn = document.getElementById("btn");
const body = document.getElementsByTagName('body')[0];
const todoContainer = document.getElementById("todoContainer");

btn.addEventListener( "click" , () => {

    const text = input.value.trim();
    
     const data = document.createElement("div");
     const todo = document.createElement("li");
     const deleteBtn = document.createElement("btn");

     todo.textContent = text;
     deleteBtn.textContent = "Delete";

     data.appendChild(todo);
     data.appendChild(deleteBtn);
     todoContainer.appendChild(data);

     input.value = "";


     deleteBtn.addEventListener( "click" , () => {
        // .removeChild(todo);
        todoContainer.removeChild(data);
    });
   
      
})

