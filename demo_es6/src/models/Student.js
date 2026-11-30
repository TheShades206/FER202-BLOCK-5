import Person from "./Person";

class Student extends Person {
  constructor(id, name, age, email, score) {
    super(name, age);
    this.id = id;
    this.email = email;
    this.score = score;
  }
  calculateAverage() {
    if (this.score.length === 0) return 0;
    const total = this.score.reduce((sum, s) => sum + s, 0);
    return total / this.score.length;
  }
  displayInfo() {console.log(this.id, this.name, this.age, this.email, this.score);
    
  }
}
