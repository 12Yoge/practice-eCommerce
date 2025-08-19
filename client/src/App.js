import React, { useState } from "react";

const App = () => {
  const [data, setData] = useState([]);

  const fetchUsers = async () => {
    const response = await fetch("/api/users");
    const result = await response.json();
    setData(result.data);
  };

  return (
    <div>
      <h1>Welcome to learn</h1>
      <button onClick={fetchUsers}>Click me</button>

      <ul>
        {data?.map((item, index) => (
          <li key={index}>{item?.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default App;
