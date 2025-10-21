// The function should: 
//  Return the string itself if it contains only one character (base case). 
//  Use recursion to reverse the string by concatenating the last character 
// of the string with the result of the recursive call on the remaining part 
// of the string (recursive case). 
//  Test the function with various string inputs to verify its correctness. 

const readline = require('readline-sync');
const chosenWord= readline.question('What word or phrase would you like to reverse?  ');

function reverseString(word) {
// console.log('Chopping off another letter.'); - this was just to test, not needed in final code.
if (word.length === 1 || word.length === 0) {
   // console.log('Reversal complete, hitting base case.'); - not needed, used just for testing. 
    return word;
}
let letter = word[word.length -1];
let restOfWord = (word.slice(0,-1));
//console.log('Current reversed string:  ' + letter + reverseString(restOfWord)); - this was also to test, not needed in final code.
return letter + reverseString(restOfWord);
}

console.log('Reversed word is:  ' + reverseString(chosenWord));