let arr = [1, 0, 4, 0, 3, 5, 45, 0, 0, 0, 60, 80, 8, 9, 0]
let zeros = []
let new_arr = []
for(let i=0;i<arr.length;i++)
{
    if(arr[i] == 0)
    {
        zeros.push(arr[i])
    }
    else{
       new_arr.push(arr[i])
    }
}

let result = zeros.concat(new_arr)
console.log("new array with zeros moved to start ",result)

// for the above code timecomplexcity and spacecomplexicity is O(n) 




