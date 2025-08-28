import { Home, Heart } from "lucide-react";

function Sidebar({ favorites }) {
  return (
    <div className="w-48 bg-peach-50 border-r p-4">
      <div className="flex items-center mb-6 space-x-2 cursor-pointer">
        <Home /> <span>Home</span>
      </div>
      <div className="flex items-center space-x-2 cursor-pointer">
        <Heart /> <span>Favorites ({favorites.length})</span>
      </div>
    </div>
  );
}

export default Sidebar;
