import React from "react";

function UserCard({ name, age, location }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.name}>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Location:</strong> {location}</p>
    </div>
  );
}


const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    margin: "10px",
    maxWidth: "250px",
    boxShadow: "2px 2px 10px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  },
  name: {
    margin: "0 0 10px",
    color: "#333",
  },
};

export default UserCard;
