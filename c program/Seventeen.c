#include <stdio.h>
int main(){
char ch;
printf("choose any operation:");
scanf("%c",&ch);
int a;
int b;
printf("choose two numbers:");
scanf("%d",&a);
scanf("%d",&b);
switch(ch){
     case '+':
       printf("%d",a+b);
       break;
     case '-':
      printf("%d",a-b);
       break;
     case '*':
     printf("%d",a*b);
      break;
     case '/':
     if(b!=0){

      printf("%d",a/b);
       }
    
     else{
      printf("invalid");
      break;
}
}
return 0;
}