
/* Shallow Copy => With a shallow copy, only the direct, top-level properties and 
their values are copied into the new object. If a property's value is a reference 
to another object (like an array or another object), the new object will hold a 
copy of that reference, not the object itself. 
 Key characteristics:
1. Creates a new object for the top level only.
2. Nested objects and arrays are shared by reference between the original and the copy.
3. Changes to nested data structures affect both the original and the copied object. 
*/
const original = {
  name: 'Alice',
  address: {city : "Indore"}
}

const shallowCopy = {...original};

shallowCopy.name = "Sumit";
shallowCopy.address.city = "Maksi";


console.log(shallowCopy);
console.log(original);

// Deep Copy
// const deepCopy = JSON.parse(JSON.stringify(original));
 const deepCopy = structuredClone(original);
 deepCopy.address.city = "Bhopal"
console.log(deepCopy);