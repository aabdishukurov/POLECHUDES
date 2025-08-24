import React from "react";
import { Link } from "react-router-dom";

function BossRoute({ user }) {
  return (
    <div className="page">
      <h1>Добро пожаловать в «Поле чудес»!</h1>
      
      {user ? (
        <h2>Привет, {user.username}!</h2>
      ) : (
        <p>Зарегистрируйтесь, чтобы сохранять свой прогресс и играть с удовольствием!</p>
      )}

      <p>Угадывай слова, получай очки и поднимайся в топе игроков.</p>

      <div style={{ margin: "20px 0" }}>
        <Link to="/game"><button>Начать игру</button></Link>
        {/* <Link to="/rules"><button>Правила</button></Link>
        <Link to="/top"><button>Топ игроков</button></Link> */}
      </div>

      <img 
        src="https://cdn-icons-png.flaticon.com/512/616/616408.png" 
        alt="Поле чудес" 
        className="img"
      />
    </div>
  );
}

export default BossRoute;
