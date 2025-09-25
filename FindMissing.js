
function findMissing(arr) {
  const missing = [];

  // Sort the array to ensure it's in order
  arr.sort((a, b) => a - b);

  // Loop through the array and compare consecutive elements
  for (let i = 0; i < arr.length - 1; i++) {
    let current = arr[i];
    let next = arr[i + 1];

    // If there's a gap, push all missing numbers between current and next
    for (let j = current + 1; j < next; j++) {
      missing.push(j);
    }
  }

  return missing;
}

const result = findMissing([0, 3, 4, 6, 7, 8, 10]);
console.log("Missing numbers:", result); 
