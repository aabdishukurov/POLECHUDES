import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import BossRoute from "./pages/BossRoute/BossRoute";
import Register from "./pages/Register";
import Game from "./pages/Game";
import Rules from "./pages/Rules";
import Top from "./pages/Top";
import Profile from "./pages/Profile";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  return (
    <>
      <Header user={user} />
      <Routes>
        <Route path="/" element={<BossRoute user={user} />} />
        
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/game" element={<Game />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/top" element={<Top />} />
        <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
      </Routes>
    </>
  );
}

export default App;
