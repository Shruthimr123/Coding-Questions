let fname = "shruthi";

function allNonRepeatingChars(fname) {
  let cleanedStr = fname.replace(/[\^w]/g, '').toLowerCase();
  let fname_array = cleanedStr.split('');
  let result = [];

  for (let i = 0; i < fname_array.length; i++) {
    let count = 0;

    for (let j = 0; j < fname_array.length; j++) {
      if (fname_array[i] === fname_array[j]) {
        count++;
      }
    }

    if (count === 1) {
      result.push(fname_array[i]);
    }
  }

  return result.length ? result.join('') : ["No non-repeating characters"];
}

console.log(allNonRepeatingChars(fname));  
