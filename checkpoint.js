// the problem of length of the sentence
// the number of words in the sentence
// the number of vowels in the sentence

function analyzeSentence(sentence) {
  var lengthCount = 0;
  var vowelCount = 0;
  var wordCount = 1;

  // for loop to go through each character
  for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i];
    lengthCount++;

    if (ch === ".") {
      break;
    }
    if (ch === " ") {
      wordCount++;
    }
    if ("aeiouAEIOU".includes(ch)) {
      vowelCount++;
    }
  }
  return {
    length: lengthCount,
    words: wordCount,
    vowel: vowelCount,
  };
}

const sentence = "Today is a good day.";
console.log(analyzeSentence(sentence));
