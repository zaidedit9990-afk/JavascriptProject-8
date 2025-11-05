// Question#1




let firstName = prompt("Enter your first name:");


let lastName = prompt("Enter your last name:");


let fullName = firstName + " " + lastName;


alert("Welcome  " + fullName + "!");






// question#2





let mobileName = prompt("Enter your favorite mobile phone model:");



let lengthOfModel = mobileName.length;



document.writeln("Your favorite phone is: " + mobileName + "<br>");
document.writeln("Length of string: " + lengthOfModel);






// question#3








let word = "Pakistani";


let index = word.indexOf("n");


document.writeln("String: <br> " + word + "<br>");
document.writeln("Index of 'n': " + index);








// question#4








let indexWord = "Hello World";


let lastIndex = indexWord.lastIndexOf("l");


document.writeln("String: <br> " + indexWord + "<br>");
document.writeln("Last index of 'l': " + lastIndex);




// Question#5





let myWord = "Pakistani";



let char = myWord.charAt(3);


document.writeln(" <br> String: " + myWord + "<br>");
document.writeln("Character at index 3: " + char);





// question#6






let myFirstName = prompt("Enter your first name:");
let myLastName = prompt("Enter your last name:");


let myFullName = myFirstName.concat(" ", myLastName);



document.writeln(" <br> Welcome " + myFullName + "!");




// Question#7







let city = "Hyderabad";


let newCity = city.replace("Hyder", "Islam");




document.writeln(" <br> City: <br> " + city + "<br>");
document.writeln("After replacement: <br> " + newCity);





// Question#8








var message = "Ali and Sami are best friends. They play cricket and football together.";


var newMessage = message.replace(/and /g, "&");



document.writeln(" <br> Message before replacement: " + message + "<br>");
document.writeln("<br> Message after replacement: " + newMessage);






// Question#9





let str = "456";




let num = Number(str);




document.writeln("Value: " + str + "<br>");
document.writeln("Type: " + typeof (str) + "<br><br>");

document.writeln("Value: " + num + "<br>");
document.writeln("Type: " + typeof (num));





// Question#10



let userInput = prompt("Enter any text:");


let capitalText = userInput.toUpperCase();



document.writeln(" <br> User input: " + userInput + "<br>");
document.writeln("Upper case: " + capitalText);




// Question#11




let myUserInput = prompt("Enter any text:");


myUserInput = myUserInput.toLowerCase();


let words = myUserInput.split(" ");


for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
}


let titleCase = words.join(" ");



document.writeln(" <br> User input: " + myUserInput + "<br>");
document.writeln("Title case: " + titleCase);







// Question#12





var myNum = 35.36;



var result = myNum.toString().replace(".", "");


document.writeln(" <br> Number: " + myNum + "<br>");
document.writeln("Result: " + result);




// Question#13




let password = prompt("Enter your password:");



if (password.length >= 6 &&
    isNaN(password[0]) &&
    /[A-Za-z]/.test(password) &&
    /[0-9]/.test(password)) {

    document.writeln("✅ Valid Password: " + password);
}
else {
    document.writeln(" <br> ❌ Invalid password. <br>");
    document.writeln("Password must contain alphabets and numbers,<br>");
    document.writeln("must not start with a number,<br>");
    document.writeln("and must be at least 6 characters long.");
}





// Question#14





var university = "University of Karachi";


var arr = university.split("");


for (var i = 0; i < arr.length; i++) {
    document.writeln(arr[i] + "<br>");
}






// Question#15




var firstUserInput = prompt("Enter any word:");

var lastChar = userInput.charAt(firstUserInput.length - 1);


document.writeln(" <br> User input: " + firstUserInput + "<br>");
document.writeln("Last character: " + lastChar);





// Question#16








var text = "The quick brown fox jumps over the lazy dog";


var lowerText = text.toLowerCase();


var newWords = lowerText.split(" ");


var count = 0;
for (var i = 0; i < newWords.length; i++) {
  if (newWords[i] === "the") {
    count++;
  }
}


document.writeln("Text: " + text + "<br>");
document.writeln("Number of occurrences of 'the': " + count);
