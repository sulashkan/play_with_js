const shopingList = document.getElementById("shopping-list");
const btn = document.getElementById("add-item-button");

shopingList.addEventListener("click" , (e) => {
    
    if(e.target && e.target.tagName === "LI") {
        console.log("you clicked on :" , e.target.textContent);
        e.target.remove();
    }
})

let itemCount = 3;
btn.addEventListener("click" , () => {
   itemCount++;
  const newItem =   document.createElement("li");
  newItem.textContent = `New item ${itemCount}`;
   shopingList.appendChild(newItem);
  console.log(`Added : ${newItem.textContent}`)
})