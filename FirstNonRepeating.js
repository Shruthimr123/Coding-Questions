let string = "shruthi";
let arr = string.split("");
let nonRepeat = ""

// for (let i = 0; i < arr.length; i++) {
//     let count = 0;

//     for (let j = 0; j < arr.length; j++) {
//         if (arr[i] === arr[j] && i !== j) {
//             count++;
//             break
//         }
//     }

//     if (count === 0) {
//         // console.log("First non-repeating character:", arr[i]);
//         nonRepeat += arr[i] // printing non repeating characters
//     }
// }

let map = {}

for(let letter of string){
    map[letter] = (map[letter] || 0)+1
}
for(let key in map){
    if(map[key]<=1){
        nonRepeat+=key
        break
    }
}
console.log(nonRepeat)
// console.log(nonRepeat)



