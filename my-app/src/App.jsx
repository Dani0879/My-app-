import { useState } from "react";
import Sidebar from "./components/Sidebar";
import WordCard from "./components/WordCard";
import Buttons from "./components/Buttons";

const words = ["stricthorse", "developer", "frontend", "backend", "opensource"];

function App() {
  const [index, setIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const handleLike = () => {
    const newWord = words[index];
    if (!favorites.includes(newWord)) {
      setFavorites([...favorites, newWord]);
    }
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % words.length);
  };

  return (
    <div className="flex h-screen bg-peach-100">
      <Sidebar favorites={favorites} />
      <div className="flex flex-col items-center justify-center flex-1 bg-peach-200">
        <WordCard word={words[index]} />
        <Buttons onLike={handleLike} onNext={handleNext} />
      </div>
    </div>
  );
}

export default App;
