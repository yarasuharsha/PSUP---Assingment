let a=prompt("enter first number:");
let b=prompt("enter second number:");
let c=prompt("enter third number:");

a=Number(a);
b=Number(b);
c=Number(c);
if(a>b && a>c){
console.log(a+" is greater");
}
else if(b>c){
console.log(b+" is greater");
}
else{
console.log(c+"is greater");
}