let emp1 = {
 name : "shruthi",
 company :{
    prof : "Software Engineer",
    sal : 1234566
 }
}

let emp2 = structuredClone(emp1)
emp2.name = "vinay"
emp2.company.prof = "Designer"
console.log(emp2)
console.log(emp1)