const groupByAge = (people) =>
  people.reduce((acc, person) => {
    acc[person.age] = acc[person.age] || [];
    acc[person.age].push(person.name);
    return acc;
  }, {});

  const people = [
  { name: 'Shruthi', age: 25 },
  { name: 'Rahul', age: 30 },
  { name: 'Anjali', age: 25 },
  { name: 'Kiran', age: 28 },
  { name: 'Divya', age: 30 }
];

console.log(groupByAge(people));