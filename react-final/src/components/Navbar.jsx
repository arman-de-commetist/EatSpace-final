import { Link } from "react-router-dom";

export default function Navbar(){
  return (
    <nav className="app-nav">
      <div className="brand">🔥 FoodZone</div>
      <div className="links">
        <Link to="/">Главная</Link>
        <Link to="/catalog">Блюда</Link>
        <Link to="/about">О нас</Link>
      </div>
    </nav>
  );
}
