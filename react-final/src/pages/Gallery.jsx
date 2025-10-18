import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/ac/38/7c/french-inspired-cuisine.jpg",
  "https://pmgroupkz.s3.eu-north-1.amazonaws.com/uploads/esquire/2022/02/rck7hlsq-1024x683.jpeg",
  "https://restolife.kz/upload/information_system_6/6/0/4/item_604/information_items_property_220.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6GvQk-4yihIMTlxjhQzN36He7xLfAC4HgcDAPkY0GR3mAK8FTkyJ04mEBySZSeKp6Hz4&usqp=CAU.jpg",
  "https://stroikaveka54.ru/wp-content/uploads/2025/01/vinnyj-bar-restoran-5.jpg",
  "https://p1.zoon.ru/preview/LcHiOvCNoRfAVTTmancWeA/640x427x85/1/d/2/original_554ad221d12e555a1b8b4582_5a1e640e8a060.jpg",
  "https://www.shutterstock.com/image-photo/happy-friends-sharing-meal-drinks-600w-2669821027.jpg",
  "https://www.shutterstock.com/image-photo/happy-friends-night-wine-glasses-260nw-2655338107.jpg",
  "https://thumbs.dreamstime.com/z/restaurant-%C2%ABabay-%C2%ABdans-le-parc-du-mont-kok-tobe-%C3%A0-almaty-sur-%C3%AAtre-montagne-offre-une-vue-pittoresque-de-la-ville-167482696.jpg",
  "https://rasdaily.kz/thumb/prev/2025/05/05/rasdaily-50986c0731115e61f0e09eb34185632a-800x448.jpg",
];

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white pt-24 pb-16 px-6">
      {/* Заголовок */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-bold text-orange-500 mb-4">
          Галерея нашего ресторана
        </h1>
        <p className="text-gray-300">
          Откройте для себя атмосферу и уют нашего ресторана EatSpace 🍽️
        </p>
      </div>

      {/* Сетка галереи */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative rounded-2xl overflow-hidden shadow-lg border border-white/10 cursor-pointer"
            onClick={() => setSelectedImg(src)}
          >
            <img
              src={src}
              alt={`Gallery ${index + 1}`}
              className="w-full h-64 object-cover transition duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition">
              <p className="text-lg font-semibold text-white tracking-wide">
                EatSpace 🍷
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Модальное окно при клике */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
          >
            <motion.img
              src={selectedImg}
              alt="Enlarged"
              className="max-w-[90%] max-h-[90%] rounded-2xl shadow-2xl"
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
