import React from "react";
import { useNavigate } from "react-router-dom";

function Profile({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  if (!user) {
    return <h2 className="page">Вы не вошли в аккаунт.</h2>;
  }

  return (
    <div className="page">
      <h2>Профиль</h2>
      <p>Имя пользователя: <strong>{user.username}</strong></p>
      <button onClick={handleLogout}>Выйти</button>
    </div>
  );
}

export default Profile;
