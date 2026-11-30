class Person {
    constructo (name = "Unknown" ,age = 18)   {
        this.name = name;
        this.age = age;
    }
    introduce() {
        return `Xin chao, t la ${this.name}, ${this.age} tuoi`;
    }
}

export default Person;
