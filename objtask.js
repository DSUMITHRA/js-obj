// Create an object named student with properties:
//  name, age, course, and marks.
// var student={name:"sumithra",age:23,course:"fullstack",marks:98}
// console.log(student)
//student.grade='a'; //Add a new property grade and modify the marks value.
//student.marks=89;
//console.log(student)
//console.log(Object.keys(student))   // Use Object.keys() and 
// Object.values() to display all property names and their values separately.
//console.log(Object.values(student))
//Use Object.entries() to print key–value pairs together in array format.
//console.log(Object.entries(student))
// var extradetails ={city:"hyd",rollno:98}
// var student={name:"sumithra",age:23,course:"fullstack",marks:98}
// console.log(Object.assign(student,extradetails))



// Use Object.hasOwnProperty() to check if the student object has the property course and address.
// var student={name:"sumithra",age:23,course:"fullstack",marks:98}
// console.log(student.hasOwnProperty('course'))
// console.log(student.hasOwnProperty('address'))

// Make a copy of the student object and apply Object.freeze() on it.
 //Try adding or modifying properties and observe that no changes happen.

// var student={name:"sumithra",age:23,course:"fullstack",marks:98}
// console.log(Object.freeze(student))
// student.age=23;  // add
// console.log(student)

// student.marks=78;
// console.log(student) // modifying properties

//Apply Object.seal() on another copy of the object and verify that:

// var student={name:"sumithra",age:23,course: "fullstack",marks:98};

// console.log(Object.seal(student))
// student.age=24;
// console.log(student)