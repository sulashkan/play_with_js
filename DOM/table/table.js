
const btn = document.getElementsByTagName("body")[0];
console.log(btn);


btn.addEventListener("click", ()=> {

const myBody = document.getElementsByTagName("body")[0];
// console.log(myBody);

const myTable = document.createElement("table");
const myTableBody = document.createElement("tbody");

for(let i=0; i<3; i++){
    const myRow= document.createElement("tr");

    for(let j=0; j<4; j++){
        const myData = document.createElement("td");

        const text = document.createTextNode(`cell is row ${i} , coloum ${j}`)

        myData.appendChild(text);

        myRow.appendChild(myData);
    }

    myTableBody.appendChild(myRow);
}

myTable.appendChild(myTableBody);

myBody.appendChild(myTable);

myTable.setAttribute("border" , 2)


})