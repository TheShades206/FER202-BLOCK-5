import React from "react";

function FriendItem({ friend, onToggleFollow }) {
  const { id, name, age, address, isFollowing } = friend;

  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 0",
        borderBottom: "1px solid #eee",
        gap: 12,
      }}
    >
      <span>
        <strong>{name}</strong> - {age} tuổi - {address}
      </span>
      <button
        onClick={() => onToggleFollow(id)}
        style={{ minWidth: 84, padding: "4px 10px", cursor: "pointer" }}
      >
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </li>
  );
}

export default FriendItem;
