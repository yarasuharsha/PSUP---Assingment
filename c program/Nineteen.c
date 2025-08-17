#include <stdio.h>
int main(){
int a;
printf("Select the fuel type:");
scanf("%d",&a);
switch(a){
   case 1:
    printf("petrol");
    break;
    case 2:
    printf("Diesel");
    break;
    case 3:
    printf("Electric");
    break;
    default:
    printf("invalid");
}
return 0;
}