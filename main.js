// Write a function named reverseString that takes a string as input.

/* The function should:
○ Return the string itself if it contains only one character (base case).
○ Use recursion to reverse the string by concatenating the last character
of the string with the result of the recursive call on the remaining part
of the string (recursive case).
*/

//Test the function with various string inputs to verify its correctness.

function reverseString(string) {
    let lastChar = string[string.length - 1]; // Finds the last character in the string

    if (string.length <= 1) { // Base Case
        return string;
    }

    let newString = string.slice(0, string.length - 1); // Creates a new string by using all other characters except for the last character

    return lastChar + reverseString(newString); // Recursive Case
}

console.log(reverseString("recursion"));