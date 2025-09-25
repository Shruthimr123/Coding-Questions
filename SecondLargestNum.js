// function secondLargest(arr) {
//   // const unique = [...new Set(arr)];
//   // unique.sort((a, b) => b - a);
//   // return unique[1];
//   let max = arr[0]
//   for(let i=0 ; i<arr.length ; i++){
//     if(arr[i] > max){
//        max = arr[i]
//     }
//   }
//   console.log(max)
// }

// secondLargest([1,2,3,4,4,5,6])

// Sorting
function Sort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        arr.splice(j, 1)
        j--;
      }
      if (arr[i] < arr[j]) {
        let temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
      }
    }
  }
  return arr
}
const SortedArray = Sort([1, -2, -354, 3, -2, -2])

function secondLargestNum(SortedArray) {
  if (SortedArray.length >= 2) {
    console.log(`Second Largest number is: ${SortedArray[1]}`);
  } else {
    console.log("Not enough elements to find second largest.");
  }
}
secondLargestNum(SortedArray)

