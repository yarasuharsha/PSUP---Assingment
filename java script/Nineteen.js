let n=prompt("Enter the number to select type fuel needed:");
n=Number(n);
switch(n){
   case 1:
     console.log("petrol");
     break;
   case 2:
     console.log("Diesel");
     break;
   case 3:
     console.log("Electric");
     break;
   default:
     console.log("Invalid");
}