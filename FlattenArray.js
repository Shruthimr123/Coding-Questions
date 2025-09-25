function flattenRecursive(input) {
  let result = [];

  for (let i = 0; i < input.length; i++) {
    if (Array.isArray(input[i])) {
      result = result.concat(flattenRecursive(input[i]));
    } else {
      result.push(input[i]);
    }
  }
  return result;
}

// const Flat = (arr)=>{
//    return arr.flat(Infinity)  -----------> using in built method
// }

let arr = [1,3,[2,4,5,[342,34,56,45],30],20]
console.log(flattenRecursive(arr)); 
// console.log(Flat(arr))