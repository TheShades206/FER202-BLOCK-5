import { Student } from "../model/student.js";

export const createStudent = (
    id,
    name = "Unknown",
    age = 18,
    email,
    score = [],
) => new Student (id,name,age,email,(score = []));

export const createScore = (...scores) => {
    return scores;
}

