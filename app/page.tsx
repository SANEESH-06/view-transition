"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ViewTransition } from "react";
export default function Page() {
  const [clickedItem, setClickedItem] = useState<string | null>(null);

  const menuItems = [
    { id: 1, name: "Pizza", img: "/pizza.jpg", path: "/pizza-purchase" },
    { id: 2, name: "Burger", img: "/burger.jpg", path: "/burger" },
    { id: 3, name: "Sandwich", img: "/sandwich.jpg", path: "/sandwich" },
    {
      id: 4,
      name: "Garlic Bread",
      img: "/Garlicbread.jpg",
      path: "/garlic-bread",
    },
    { id: 5, name: "Burrito", img: "/burrito.jpg", path: "/burrito" },
    { id: 6, name: "Tacos", img: "/Tacos.jpg", path: "/tacos" },
    { id: 7, name: "Hot Dog", img: "/hotdog.jpg", path: "/hotdog" },
  ];

  return (
    <div className="relative bg-zinc-100 py-0 min-h-screen  overflow-hidden">
      <motion.h1
        initial={{ opacity: 0.5, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 0 }}
        transition={{ duration: 1 }}
        className="flex text-zinc-50  bg-zinc-800 text-9xl font-bold items-center justify-center mb-10"
      >
        Take Out
      </motion.h1>

      <motion.div
        initial={{ opacity: 0.5, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 0 }}
        transition={{ duration: 1 }}
        className="px-70 py-10 flex flex-col gap-5 relative z-10"
      >
        {menuItems.map((item) => (
          <Link
            key={item.id}
            href={`${item.path}?id=${item.id}`}
            onClick={() => setClickedItem(item.name)}
            className="flex bg-zinc-800 items-center rounded-4xl justify-between cursor-pointer relative transition-all hover:scale-[1.02]"
          >
            <h1 className="text-7xl text-zinc-50 hover:text-red-500 px-20 z-10">
              {item.name}
            </h1>

            <div className="overflow-hidden rounded-4xl origin-center ">
              <ViewTransition name={`page${item.id}`}>
                <Image
                  src={item.img}
                  alt={item.name}
                  width={1000}
                  height={1000}
                  className="w-100 object-cover h-80 border-zinc-50 border-7 rounded-4xl"
                />
              </ViewTransition>
            </div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}
