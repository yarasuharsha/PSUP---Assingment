#include <stdio.h>
int main(){
int a;
printf("Select the beverages:");
scanf("%d",&a);
switch(a){
   case 1:
    printf("Tea");
    break;
    case 2:
    printf("Coffee");
    break;
    case 3:
    printf("Juice");
    break;
    default:
    printf("invalid");
}
return 0;
}