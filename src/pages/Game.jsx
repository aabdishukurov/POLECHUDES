import React, { useState } from "react";
import { categories } from "../utils/words";

function Game() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [wordData, setWordData] = useState(null);
  const [input, setInput] = useState("");
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [message, setMessage] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState(7);

  const startGame = (category) => {
    setSelectedCategory(category);
    const words = categories[category];
    const randomWord = words[Math.floor(Math.random() * words.length)];
    setWordData(randomWord);
    setGuessedLetters([]);
    setMessage("");
    setAttemptsLeft(7);
    setInput("");
  };

  const handleGuessLetter = (letter) => {
    if (guessedLetters.includes(letter)) return;

    setGuessedLetters([...guessedLetters, letter]);

    if (!wordData.word.includes(letter)) {
      setAttemptsLeft(attemptsLeft - 1);
    }

    if (wordData.word.split("").every(l => guessedLetters.includes(l) || l === letter)) {
      setMessage(" Вы угадали слово!");
    } else if (attemptsLeft - 1 <= 0) {
      setMessage(`Вы проиграли. Слово было: ${wordData.word}`);
    }
  };

  const handleGuessWord = () => {
    if (input.toLowerCase() === wordData.word.toLowerCase()) {
      setMessage(" Правильно!");
    } else {
      setAttemptsLeft(attemptsLeft - 1);
      setMessage("Неправильно");
    }
    setInput("");
  };

  const renderWord = () => {
    return wordData.word.split("").map((letter, idx) => (
      <span key={idx} style={{ margin: "0 5px", fontSize: "24px" }}>
        {guessedLetters.includes(letter) ? letter : "_"}
      </span>
    ));
  };

  if (!selectedCategory) {
    return (
      <div className="page">
        <h2>Выберите категорию</h2>
        {Object.keys(categories).map(cat => (
          <button key={cat} onClick={() => startGame(cat)}>{cat}</button>
        ))}
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Категория: {selectedCategory}</h2>
      <p><b>Вопрос:</b> {wordData.question}</p>
      <div style={{ margin: "20px 0" }}>{renderWord()}</div>
      <p>Попыток осталось: {attemptsLeft}</p>

      <input
        type="text"
        placeholder="Введите букву или слово"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        maxLength={wordData.word.length}
      />
      <div>
        <button onClick={() => {
          if(input.length === 1) handleGuessLetter(input.toLowerCase());
          else handleGuessWord();
        }}>Отправить</button>
        <button onClick={() => startGame(selectedCategory)}>Следующее слово</button>
      </div>
      <p>{message}</p>
    </div>
  );
}

export default Game;
