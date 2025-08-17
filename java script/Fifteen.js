let ch = prompt("Enter any character:");
if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
    console.log("Alphabet");
}
else if (ch >= '0' && ch <= '9') {
    console.log("Digit");
}
else {
    console.log("Special Character");
}
