// function isAnagram(str1, str2){
//   cleanedStr1 = str1.replace(/[^\w]/g , '')
//   console.log(cleanedStr1)
//   cleanedStr2 = str2.replace(/[^\w]/g , '')

//   if(cleanedStr1.length !== cleanedStr2.length) return false

//   return cleanedStr1.split('').sort().join('') ==  cleanedStr2.split('').sort().join('')
// }
// console.log( isAnagram('listen  ' , 'silent'))

function isAnagram(s1, s2) {
  if (s1.length !== s2.length) {
    console.log("Both strings should be of same length");
    return;
  }

  let s2Array = s2.split(''); // To track used characters

  for (let i = 0; i < s1.length; i++) {
    let found = false;
    for (let j = 0; j < s2Array.length; j++) {
      if (s1[i] === s2Array[j]) {
        s2Array[j] = null; // Mark as used
        found = true;
        break;
      }
    }
    if (!found) {
      console.log("It is not an Anagram");
      return;
    }
  }

  console.log("It is an Anagram");
}

isAnagram('silent', 'listen');
