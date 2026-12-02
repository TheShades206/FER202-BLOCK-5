import React, { useState } from "react";

function DemoState() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 5);
  };
  const decrement = () => {
    setCount(count - 5);
  };
  const reset = () => {
    setCount(100);
  };
  return (
    <div>
      <p>so luong: {count}</p>
      <button onClick={increment}>Tang</button>
      <button onClick={decrement}>Giam</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
export function ChangeName() {
  const [name, setName] = useState("huuphong");
  return (
    <div>
      <p>Ten : {name}</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="dit me input"
      ></input>
      <button onClick={() => setName("huuphong")}>Reset</button>
    </div>
  );
}
export function ListStudent() {
    const [students, setStudents] = useState([
        "Nguyen Van A",
        "Tran thi B",
        "Le van C",
    ]);

    return(
        <div>
            <h2>Danh sach sinh vien</h2>
            <ul>
                {students.map((student, index) => (
                    <li key={index}>{student}</li>
                ))}
            </ul>
        </div>
    )
}
export default DemoState;
