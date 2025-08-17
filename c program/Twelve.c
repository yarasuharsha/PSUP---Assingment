#include <stdio.h>
 int main(){
  int num;
  printf("Enter marks:");
  scanf("%d",&num);
 if(num<50){
  printf("fail");
}
else if(num>=50 && num<=74){
printf("C");
}
else if(num>74 && num<=89){
printf("B");
}
else if(num>89 && num<=100){
printf("A");
}
return 0;
}