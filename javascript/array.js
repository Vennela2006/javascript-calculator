let a=['orange','apple','blueberry','blackberry'];
a.forEach(element => {
    console.log(element);
});


//add from last
a.push('mango');
a.forEach(element => {
    console.log(element);
});

//remove from start
a.pop();
a.forEach(element => {
    console.log(element);
});

//add at start
a.unshift('pineapple');
a.forEach(element => {
    console.log(element);
});
//delete from start
a.shift();
a.forEach(element => {
    console.log(element);
});