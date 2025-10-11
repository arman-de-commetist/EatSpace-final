import { Link } from "react-router-dom";

export default function Home(){
  return (
    <div className="container">
      <div className="hero">
        <h1>Добро пожаловать в FoodZone</h1>
        <p>Лучшие рецепты со всего мира — быстро и вкусно</p>
        <Link className="btn primary" to="/catalog">Посмотреть меню</Link>
      </div>
    </div>
  );
}
