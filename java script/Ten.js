let num=prompt("Enter the year:");
num=Number(num);

if(num%4==0 && num%100!=0 || num%400==0){
console.log("leap year");
}
else{
console.log("not a leap year");
}
