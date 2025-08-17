a=int(input("Enter the marks of the student:"))
if(a<50 and a>=0):
    print("Fail")

elif a>=50 and a<=74:
    print("C")

elif a>74 and a<=89:
    print("B")

elif(a>89 and a<=100):
    print("A")

else:
    print("invalid");
