#include <stdio.h>
 int main(){
  int a;
int b;
int c;
  printf("Enter three numbers:");
  scanf("%d",&a);
  scanf("%d",&b);
  scanf("%d",&c);
 if(a>b && a>c){
  printf("%d is greater",a);
}
else if(b>c){
printf("%d is greater",b);
}
else{
printf("%d is greater",c);
}
return 0;
}