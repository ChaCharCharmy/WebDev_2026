// Lists in JS are called arrays
// Arrays a list

// This creates an empty array
let users = [];
console.log(users)

// This populates te list with values
users = ['Joe', 'Jane', 'Jason', 'Janet'];
console.log(users)

// We can create an array with values immmediately
let colors = ['red', 'green', 'blue'];
console.log(colors);

// Accessing a value in an array based on its position
// Array positions always start on 0
console.log(colors[0]);

// This shows how many values we have in our array
console.log(colors.length);

// <li>Joe</li>
// = replaces new content, + appends new content to the existing content 
document.getElementById('users').innerHTML += 
'<li>' +users[0] +'</li>';
document.getElementById('users').innerHTML += 
'<li>' +users[1] +'</li>';
document.getElementById('users').innerHTML += 
'<li>' +users[2] +'</li>';
document.getElementById('users').innerHTML += 
'<li>' +users[3] +'</li>';

// ^above list is shit, introducing: LOOPS :)