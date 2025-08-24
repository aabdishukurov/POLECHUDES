import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (username && password) {
      const newUser = { username, password };
      localStorage.setItem("user", JSON.stringify(newUser));
      setUser(newUser);
      navigate("/game");
    } else {
      alert("Заполните все поля!");
    }
  };

  return (
    <div className="page">
      <h2>Регистрация</h2>
      <div className="card">
        <input
          type="text"
          placeholder="Имя пользователя"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleRegister}>Зарегистрироваться</button>
      </div>
    </div>
  );
}

export default Register;
