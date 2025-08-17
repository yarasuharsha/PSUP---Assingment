let n=prompt("Enter the number to select type  beverage needed:");
n=Number(n);
switch(n){
   case 1:
     console.log("Tea");
     break;
   case 2:
     console.log("Coffee");
     break;
   case 3:
     console.log("Juice");
     break;
   default:
     console.log("Invalid");
}