n=int(input("Enter the number to choose fuel:"))
match n:
    case 1:
        print("Petrol")
    case 2:
        print("Diesel")
    case 3:
        print("Electric")
    case _:
        print("Invalid")