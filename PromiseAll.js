const task1 = () =>
  new Promise((resolve) => setTimeout(() => resolve('Task 1'), 1000));

const failTask = () =>
  new Promise((resolve,reject) => setTimeout(() => reject('Failed Task'), 1000));

const task3 = () =>
  new Promise((resolve) => setTimeout(() => resolve('Task 3'), 2000));

Promise.all([task1(), failTask(), task3()])
  .then((results) => {
    console.log(results); 
  })
  .catch((err) => {
    console.error('One task failed:', err);
  });
