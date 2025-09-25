let arr = [1, 3, 2, 2, 3, 4]
// const unique = (arr) => [...new Set(arr)];
// console.log(unique(arr))

// function removeDuplicate(arr) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (!result.includes(arr[i])) {
//             result.push(arr[i]);
//         }
//     }

//     return result;
// }

// console.log(removeDuplicate([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]


function removeDuplicate(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j] && i!==j) {
        arr.splice(j, 1); // remove the duplicate
        j--; // adjust index after removal
      }
    }
  }
  return arr;
}
console.log(removeDuplicate([1, 2, 2, 3, 4, 4, 5])); 