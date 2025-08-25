import React from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import useFetch from "./hooks/useFetch";
import './App.css'


function App() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/photos");

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>Error: {error.message}</h1>;

  return (
  <div style={{ padding: "20px" }}>
    <h1>Fetched Data</h1>
    <ul style={{ listStyle: "none", padding: 0 }}>
      {data.map((post) => (
        <li
          key={post.id}
          style={{
            border: "1px solid #ddd",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ margin: "0 0 10px" }}>{post.title}</h2>
          <p>{post.body}</p>
        </li>
      ))}
    </ul>
  </div>
);

}
export default App
