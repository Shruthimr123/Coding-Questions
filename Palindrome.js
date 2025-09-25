function Palindrome(fname) {
  // Remove whitespaces and convert to lowercase 
  let cleanStr = fname.replace(/\s+/g, '').toLowerCase();

  let reversed_string = "";
  let fname_array = cleanStr.split('');

  for (let i = fname_array.length - 1; i >= 0; i--) {
    reversed_string += fname_array[i];
  }

  if (cleanStr === reversed_string) {
    console.log(`${fname} is a palindrome`);
  } else {
    console.log(`${fname} is not a palindrome`);
  }
}

Palindrome(" nayan ");         // nayan is a palindrome
Palindrome("n a y a n");     // n a y a n is a palindrome
Palindrome("hello world");   // hello world is not a palindrome
