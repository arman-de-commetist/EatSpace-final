import { useState } from "react";

export default function About() {
  const [booked, setBooked] = useState(false);

  const handleBooking = () => {
    setBooked(true);
    setTimeout(() => setBooked(false), 3000); 
  };

  return (
    <div className="bg-gradient-to-b from-[#141414] to-[#1e1e1e] text-gray-200 min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 drop-shadow-lg">
          О ресторане <span className="text-red-500">FoodZone</span>
        </h1>

        <p className="text-lg leading-relaxed text-gray-300">
          Добро пожаловать в{" "}
          <span className="text-red-500 font-semibold">FoodZone</span> —
          место, где страсть к еде превращается в искусство. Мы создаём блюда
          только из свежих ингредиентов и с любовью к каждому гостю.
        </p>

        <p className="text-lg text-gray-400">
          🍕 Горячая пицца, 🍔 сочные бургеры, 🍰 нежные десерты —
          всё, чтобы ваш визит стал незабываемым!
        </p>

        <button
          onClick={handleBooking}
          className="mt-6 px-6 py-3 bg-yellow-500 text-black font-semibold rounded-xl shadow-lg hover:bg-yellow-400 hover:scale-105 transition-all duration-300"
        >
          Забронировать столик
        </button>

        {/* Анимация появления и исчезновения */}
        {booked && (
          <div
            className="mt-6 text-green-400 text-lg font-semibold animate-fadeInOut"
          >
            ✅ Вы успешно забронировали столик в FoodZone!
          </div>
        )}
      </div>
    </div>
  );
}
