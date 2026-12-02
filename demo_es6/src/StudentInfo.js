import React from 'react'

function StudentInfo() {
  const name = "nguyen van a";
  const age = 20;
  const averageScore = 8.5;
  const students = [
    { id: 1, name: "nguyen van a", age: 20, averageScore: 8.5 },
    { id: 2, name: "tran thi b", age: 21, averageScore: 7.8 },
    { id: 3, name: "le van c", age: 19, averageScore: 9.0 },
  ];
  return (
    <div>
      {students.map((student) => {
        const rank =
          student.averageScore >= 8.0
            ? "Giỏi"
            : student.averageScore >= 6.5
            ? "Khá"
            : student.averageScore >= 5.0
            ? "Trung bình"
            : "Yếu";

        return (
          <div key={student.id}>
            <h3>Tên: {student.name}</h3>
            <p>Tuổi: {student.age} | Điểm TB: {student.averageScore} | Xếp loại: {rank}</p>
          </div>
        );
      })}
    </div>

  )
}

export default StudentInfo;