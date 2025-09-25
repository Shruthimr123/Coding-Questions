function countVowels(str) {
//   return str.match(/[aeiou]/gi)?.length || 0;
let str_array = str.split('')
let count =0
 for(i=0; i<str_array.length ;i++ )
 {
  //   if( str_array[i] == 'a'|| str_array[i] == 'e'|| str_array[i] == 'i'|| str_array[i] == 'o'||str_array[i] == 'u' )
  if('aeiou'.includes(str_array[i].toLowerCase())){
    count++
  }
 }
 return count
}
console.log(countVowels("shruthi"))


