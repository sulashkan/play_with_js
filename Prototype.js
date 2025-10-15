
function Animal(props){
    this.props = props;
}

Animal.prototype.eat = function(){
    console.log(this.type + "is eating")
}

const dog = new Animal("dog");
dog.eat();

console.log(dog);

