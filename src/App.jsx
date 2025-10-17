import React from "react";
import "./App.css";

export default function App() {
  // Static user data (like what we'd get from an API)
  const users = [
    { id: 1, name: "Leanne Graham", email: "Sincere@april.biz", phone: "1-770-736-8031" },
    { id: 2, name: "Ervin Howell", email: "Shanna@melissa.tv", phone: "010-692-6593" },
    { id: 3, name: "Clementine Bauch", email: "Nathan@yesenia.net", phone: "1-463-123-4447" },
    { id: 4, name: "Patricia Lebsack", email: "Julianne.OConner@kory.org", phone: "493-170-9623" },
    { id: 5, name: "Chelsey Dietrich", email: "Lucio_Hettinger@annie.ca", phone: "(254)954-1289" },
  ];

  return (
    <div className="app">
      <header>
        <h1>User Directory</h1>
        <p className="subtitle">Static data displayed from code (no API fetch)</p>
      </header>

      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            <div className="avatar">{user.name[0]}</div>
            <div className="info">
              <h3>{user.name}</h3>
              <p>Email: {user.email}</p>
              <p>Phone: {user.phone}</p>
            </div>
          </li>
        ))}
      </ul>

      <footer>
        <small>Data originally from JSONPlaceholder API</small>
      </footer>
    </div>
  );
}
