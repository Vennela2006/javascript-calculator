//object creation
let car={

    //assigning vlaues in object 
    
     brand:"Ford",
     Model:"Eco Sport",
     year:2022,

     //creationg function inside object
     start : function(){
    console.log("Car started");
}    

};

//calling function which is inside object
car.start();

//modification of object value
car.year = 2026;

//displaying values of object in a loop
for(let key in car){
    console.log(key,car[key]);
}

