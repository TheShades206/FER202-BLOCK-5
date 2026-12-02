import React, { useState } from "react";
import friendsData from "../datas/friends";
import FriendItem from "./FriendItem";

function FriendList() {
  const [friends, setFriends] = useState(friendsData);

  const toggleFollow = (id) => {
    setFriends(
      friends.map((friend) =>
        friend.id === id
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend
      )
    );
  };

  return (
    <div>
      <h3 style={{ margin: "0 0 4px" }}>My Friends</h3>
      <p style={{ margin: "0 0 12px", color: "#555" }}>
        Total friends: {friends.length}
      </p>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={toggleFollow}
          />
        ))}
      </ul>
    </div>
  );
}

export default FriendList;
