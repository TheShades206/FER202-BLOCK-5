import React, { useState } from "react";
import studentProfile from "../datas/student";

function StudentProfile() {
  const {
    avatar,
    fullName,
    studentId,
    className,
    subject,
    hobbies,
    isOnline: initialOnline,
  } = studentProfile;

  const [isOnline, setIsOnline] = useState(initialOnline);

  return (
    <div
      style={{
        display: "flex",
        gap: 20,
        alignItems: "flex-start",
        textAlign: "left",
      }}
    >
      <div style={{ position: "relative", width: 100, flexShrink: 0 }}>
        <img
          src={avatar}
          alt={fullName}
          width={100}
          style={{ display: "block", borderRadius: 8 }}
        />
        <span
          style={{
            position: "absolute",
            left: 4,
            bottom: 4,
            padding: "2px 6px",
            borderRadius: 12,
            backgroundColor: isOnline ? "green" : "gray",
            color: "white",
            fontSize: 11,
            border: "2px solid white",
          }}
        >
          {isOnline ? "Online" : "Offline"}
        </span>
      </div>

      <div style={{ flex: 1 }}>
        <h1 style={{ margin: 0 }}>{fullName}</h1>
        <p style={{ margin: "4px 0 12px", color: "#555" }}>
          Student profile card
        </p>

        <p style={{ margin: "4px 0" }}>
          <strong>Information:</strong> {fullName.trim()} ({studentId}) -{" "}
          {className}, {subject}
        </p>
        <p style={{ margin: "4px 0" }}>
          <strong>Student ID:</strong> {studentId}
        </p>
        <p style={{ margin: "4px 0" }}>
          <strong>Class:</strong> {className}
        </p>
        <p style={{ margin: "4px 0" }}>
          <strong>Subject:</strong> {subject}
        </p>

        

        <div style={{ marginTop: 12 }}>
          <p style={{ margin: "0 0 4px" }}>
            <strong>Hobbies:</strong>
          </p>
          <ul
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              listStyle: "none",
            }}
          >
            {hobbies.map((hobby, index) => (
              <li
                key={index}
                style={{
                  padding: "4px 10px",
                  backgroundColor: "#f2f2f2",
                }}
              >
                {hobby}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ marginTop: 12 }}>
          <p style={{ margin: "0 0 6px" }}>
            <strong>Current Student Status:</strong>
            
          </p>
          <p><strong>{isOnline ? "Online - Student is Available now" : "Offline - Nope"}</strong></p>
          <button
            onClick={() => setIsOnline(!isOnline)}
            style={{ padding: "4px 10px", cursor: "pointer" }}
          >
            {isOnline ? "Switch to Offline" : "Switch to Online"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
