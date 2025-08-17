n=int(input("Enter the number to choose beverages:"))
match n:
    case 1:
        print("Tea")
    case 2:
        print("Coffee")
    case 3:
        print("Juice")
    case _:
        print("Invalid")