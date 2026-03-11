function greet(name) {
  console.log("Hello, " + name);
}//callbackFunction

function sayBye(name) {
  console.log("Goodbye, " + name);
}//callbackFunction

function processName(name, callback) {
  callback(name);
}//higherOrderFunction

processName("Niraj", greet);   // Hello, Niraj
processName("Niraj", sayBye);  // Goodbye, Niraj
//how greet and sayBye are able to acces niraj
// so we in our processName() function we passed two paramaters name and callback and what that function does is giviing argument to the callback functions