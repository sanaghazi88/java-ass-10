// q : 1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello, " + fullName + "! Welcome.");
document.write("<h1>Hello, " + fullName + "! Welcome.</h1>");




// q : 2
var favoritePhone = prompt("Enter your favorite mobile phone model:");

// length
var stringLength = favoritePhone.length;
document.write("My favorite phone is: " + favoritePhone + "<br>");
document.write("Length of string: " + stringLength + "<br>");



// q : 3 string variable
var word = "Pakistani";
var indexOfN = word.indexOf("n");
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + indexOfN + "<br>");


// q : 4
var word = "Hello World";
var lastIndexOfL = word.lastIndexOf("l");
document.write("String: " + word + "<br>");
document.write("index of 'l': " + lastIndexOfL + "<br>");

// q : 5

var word = "Pakistani";
var character = word.charAt(3);
document.write("String: " + word + "<br>");
document.write(" index 3: " + character + "<br>");

// q :6
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName.concat(" ", lastName);
document.write("<h1>Hello, " + fullName + "! Welcome.</h1>" + "<br>");

// q: 7
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br>");


// q : 8

var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replace(/and/g, "&");

document.write("Original Message: " + message + "<br><br>");
document.write("Updated Message: " + newMessage + "<br>");


// q : 9 initial string variable

var stringVal = "472";
var numberVal = Number(stringVal);
document.write("Value: " + stringVal + "<br>");
document.write("Type: " + typeof(stringVal) + "<br>");
document.write("Value: " + numberVal + "<br>");
document.write("Type: " + typeof(numberVal) + "<br>")

// q : 10

var userInput = prompt("Enter any text:");
var upperCaseInput = userInput.toUpperCase();

document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + upperCaseInput + "<br>");

//  q : 11

var userInput = prompt("Enter a word to convert to title case:");

var titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
document.write("User input: " + userInput + "<br>");
document.write("Title case: " + titleCaseInput);

q :12

var num = 35.36;
var numString = num.toString();
var resultString = numString.replace(".", "");

document.write("Number: " + num + "<br>");
document.write("Result: " + resultString);



