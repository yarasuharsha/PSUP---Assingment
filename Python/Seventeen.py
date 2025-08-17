n = input("Enter the operator (+, -, *, /): ")
a = int(input("Enter two numbers: "))
b = int(input(" "))

match n:
    case '+':
        print("Result:", a + b)
    case '-':
        print("Result:", a - b)
    case '*':
        print("Result:", a * b)
    case '/':
        if b != 0:
            print("Result:", a / b)
        else:
            print("Error!")
    case _:
        print("Invalid operator!")
