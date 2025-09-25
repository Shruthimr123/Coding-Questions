// let fname="shruthi"
// function reverseString(fname) {
//   return fname.split('').reverse().join('');
//  }
// console.log( reverseString(fname))


let lname = "vinay"
function reverseString(lname){
    let lname_array = lname.split('')
    let reversed_array = ""
    console.log(lname_array) //[ 'v', 'i', 'n', 'a', 'y' ]
    console.log(lname_array.length )
    for(let i = lname_array.length -1 ; i >= 0;i--){
       reversed_array += lname_array[i]
    }
    console.log(reversed_array)
}
reverseString(lname)

