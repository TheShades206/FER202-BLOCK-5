import React from 'react';

function DemoProp({ name = 'Nguyễn Văn A', age = 20, major = 'CNTT' }) {
  return (
    <div>
      <h2>Demo Props</h2>
      <p>Tên: {name}</p>
      <p>Tuổi: {age}</p>
      <p>Ngành: {major}</p>
    </div>
  );
}

export default DemoProp;
