function Buttons({ onLike, onNext }) {
  return (
    <div className="flex space-x-4">
      <button
        onClick={onLike}
        className="px-4 py-2 rounded-lg flex items-center space-x-2 bg-white shadow hover:bg-pink-100 transition"
      >
        ❤️ <span>Like</span>
      </button>
      <button
        onClick={onNext}
        className="px-4 py-2 rounded-lg flex items-center space-x-2 bg-white shadow hover:bg-pink-100 transition"
      >
        👉 <span>Next</span>
      </button>
    </div>
  );
}

export default Buttons;
