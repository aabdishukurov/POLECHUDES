import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header({ user }) {
  return (
    <header className="header">
      <div className="logo">Поле Чудес</div>
      <nav>
        <Link to="/">Главная</Link>
        <Link to="/game">Игра</Link>
        <Link to="/rules">Правила</Link>
        <Link to="/top">Топ</Link>
      </nav>
      <div>
        {user ? (
          <Link to="/profile">
            <button>Профиль</button>
          </Link>
        ) : (
          <Link to="/register">
            <button>Регистрация</button>
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
