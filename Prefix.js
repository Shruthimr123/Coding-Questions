// let arr = ["shruthi" , "shravya", "shriya" , "shilpa"]
// let prefix = ""
// let new_arr = arr.map(data => data.split(""))

// for(let i=0 ; i< new_arr.length ; i++){
//     let char = new_arr[0][i]
//     if(new_arr.every(word=> word[i] == char))
//     {
//         prefix += char
//     }
// }
// console.log(prefix)

let arr = ["shruthi", "shravya", "shriya", "shilpa"];
let prefix = "";

let minLength = arr[0].length;
for (let i = 1; i < arr.length; i++) {
    if (arr[i].length < minLength) {
        minLength = arr[i].length;
    }
}

for (let i = 0; i < minLength; i++) {
    let currentChar = arr[0][i];
    let allMatch = true;

    for (let j = 1; j < arr.length; j++) {
        if (arr[j][i] !== currentChar) {
            allMatch = false;
            break;
        }
    }

    if (allMatch) {
        prefix += currentChar;
    } else {
        break; 
    }
}

console.log(prefix);