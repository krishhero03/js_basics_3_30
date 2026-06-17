//! class

// let john = {
//   names: "John",
//   email: "john@gmail.com",
//   password: "12345",
// };

// let user = {
//   names: "user",
//   email: "user@gmail.com",
//   password: "12345",
// };

class User {
  name;
  email;
  #password; // private property

  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.#password = password;
  }

  getPassword() {
    return this.#password;
  }
}

// let john = new User("John Doe", "john@gmail.com", "123456");
// let ram = new User("Ram Doe", "ram@gmail.com", "123456");
// console.log(john);
// console.log(john.name);
// console.log(john.getPassword());
// console.log(john["email"]);

//! Student(name,email,password,faculty,roll,batch)

class Student extends User {
  faculty;
  batch;
  roll;
  // #password; // private property

  // super()
  constructor(name, email, password, faculty, roll, batch) {
    // this.name = name;
    // this.email = email;
    // this.#password = password;
    super(name, email, password);
    this.faculty = faculty;
    this.roll = roll;
    this.batch = batch;
  }

  introduce() {
    console.log("This is Student Class");
  }

  // getPassword() {
  //   return this.#password;
}

let ram = new Student("Ram Doe", "ram@gmail.com", "123456", "JS", "1", "1");
// console.log(ram);
// console.log(ram.getPassword());
// console.log(ram.email);
// ram.introduce();
// john.introduce();

//* abstraction
// class MakeCofffee {
//   start() {}
//   #grinding() {
//     console.log("grinding");
//   }
//   #heatingWater() {
//     console.log("Heating Water");
//   }
//   #processing() {
//     console.log("processing");
//   }
//   #despatch() {
//     console.log("Coffee is ready");
//   }
// }
// const cm = new MakeCofffee();
// cm.start();

class Circle {
//   radius;
//   constructor(r) {
//     this.radius = r;
//   }
//   set rad(r) {
//     this.radius = r;
//   }
//   get area() {
//     return Math.PI * this.radius * this.radius;
//   }
// }

// const c1 = new Circle(10);
// console.log(c1.area);
// c1.rad = 12;
// console.log(c1.area);
