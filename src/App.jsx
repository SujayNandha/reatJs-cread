import React from "react";
import UserCard from "./components/UserCard";

function App() {
  return (
    <div>
      <h1>User Profiles</h1>
      <UserCard name="Sujay" age={24} location="India" />
      <UserCard name="John Doe" age={30} location="USA" />
      <UserCard name="Priya Sharma" age={28} location="UK" />
    </div>
  );
}

export default App;
