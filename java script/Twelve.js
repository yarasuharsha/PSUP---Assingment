let num=prompt("Enter a number:");
num=Number(num);
if(num<50 && num>=0){
console.log("Fail");
}
else if(num>=50 && num<=74){
console.log("C");
}
else if(num>74 && num<=89){
console.log("B");
}
else if(num>89 && num<=100){
console.log("A");
}
else{
console.log("Invalid");
}