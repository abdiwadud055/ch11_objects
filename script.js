// 1. Create an object
let person = {
  name: "Alice",
  age: 25,
  city: "London",
};

// 2. Access properties (dot notation)
console.log(person.name);
console.log(person.age);

// 3. Access properties (bracket notation)
console.log(person["city"]);

// 4. Add new property
person.job = "Developer";

// 5. Update property
person.age = 26;

// 6. Delete property
delete person.city;

// 7. Print whole object
console.log(person);

//What this shows
//Objects store data as key : value pairs
//Use . or [] to access values
//You can add, update, and delete properties
