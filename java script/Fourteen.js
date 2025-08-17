let a=prompt("enter a number:");
a=Number(a);
if(a%5==0 && a%3==0){
console.log(a+"is divisible by 3 and 5");
}
else if (a%5==0){
console.log(a+" is divisible by 5");
}
else if(a%3==0){
console.log(a+"is divisible by 3");
}
else{
console.log("not divisible by both");
}