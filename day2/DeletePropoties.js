const car={
    type:"Racing",
    color:"Red",
    year:2022,
    price:10000,
}
car.color="Blue";
car.model="Toyota";
console.log(car);
//delete
delete car.color;
console.log(car);