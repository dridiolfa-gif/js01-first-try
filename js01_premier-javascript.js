
// Sentence analysis - Counting characters, words, and vowels
let sentence = "JavaScript is a powerful language.";

// Three counter variables
let charCount = sentence.length;
let wordCount = sentence.split(" ").length;
let vowelCount = 0;

// Count vowels in the sentence
for (let i = 0; i < sentence.length; i++) {
  let char = sentence[i].toLowerCase();
  if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
    vowelCount++;
  }
}

// Display results
console.log("Sentence: " + sentence);
console.log("Number of characters: " + charCount);
console.log("Number of words: " + wordCount);
console.log("Number of vowels: " + vowelCount);