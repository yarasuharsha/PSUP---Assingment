n=int(input("Enter a number to check it is divisible by 5 and 3:"))
if n%5==0 and n%3==0:
    print("Divisible by 5 and 3")
elif n%3==0:
    print("Divisible by 3")
elif n%5==0:
    print("Dvisible by 5")
else:
    print("not divisible by 3 and 5")