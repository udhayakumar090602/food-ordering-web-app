import React, { useEffect, useState } from 'react';

const Test = () => {
  const [names, setNames] = useState([]);

  useEffect(() => {
    const userNames = async () => {
      try {
        const API_URL = "https://jsonplaceholder.typicode.com/users";
        const response = await fetch(API_URL);
        const data = await response.json();
        setNames(data);
      } catch (err) {
        console.log("Error fetching names:", err);
        setNames([]);
      }
    };

    userNames();
  }, []);

  return (
    <div>
      <h2>First Three User Names</h2>
      <ul>
        {names.slice(0, 3).map((item) => (
          <li key={item}>
            <h3>{item.name}</h3>
          </li>
          ))}
       </ul>
    </div>
  );
};

export default Test;
