#include <stdio.h>
int main(){
char ch;
printf("Enter a alphabet:");
scanf("%c",&ch);
if(ch>='A' && ch<='Z'){
printf("Uppercase");
}
return 0;
}