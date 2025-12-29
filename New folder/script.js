//  let array1=[1,2,3];
//  let array2=[4,5,6];
//  let number=[...array1,array2];
//  console.log (number);

// // combined
// let value1=[10];
// let value2=[12];
// let numbers=[...value1,value2]
// console.log(numbers);

// callback functin 
//  function greet(name,callback){
//      console.log("hello",name)
//     callback();

//  }
//  function bye(){
//  console.log("bye")
//  }

//  greet("alishba",bye)
// //  generate promise
//   const mypromise= new Promise((resolve,reject)=>{
//   const success=false;
//   setTimeout(()=>{
//   if(success){
//  resolve("operation successfully");

//  }
//   else{
//      reject(new Error("operation failed"))
//  }

//  } ,6000)
//  })
//   mypromise
//   .then(result=> console.log(result))
// .catch(error=> console.log(error))
// //                                                      /////// practice
//  function greet(name,callback){
//      console.log("hello",name)
//     callback();

//  }
//  function bye(){
//  console.log("bye")
//  }

//  greet("alishba",bye)
// //  generate promise
//   const yourpromise= new Promise((resolve,reject)=>{
//   const success=false;
//   setTimeout(()=>{
//   if(success){
//  resolve("operation successfully");

//  }
//   else{
//      reject(new Error("operation failed"))
//  }

//  } ,6000)
//  })
//   yourpromise
//   .then(result=> console.log(result))
// .catch(error=> console.log(error))

//                                                          /// API///
// fetch('https://api.escuelajs.co/api/v1/products/29')
// .then ((response)=>{
// return response.json();
// })
// .then((data)=>{
// console.log(data,"title");
// })

// //                                                             /// asynk//
//    async function fetchdata(){
//   const response  = await fetch('https://api.escuelajs.co/api/v1/products/29')
//   const data = await response.json();
//   console.log(data);
//   }

// task
//  async function fetchdata(){
//      const response = await fetch('https://cataas.com/api/cat')
//      const data =  await response.json();
//  console.log(data);
//  }
//  fetchdata();

 








