"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ViewTransition } from "react";
export default function PizzaPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "1";

  return (
    <div className="flex flex-col px-50 md:flex-row-reverse p-10 bg-zinc-100 min-h-screen relative overflow-hidden items-center justify-between gap-10">
      {/* Right section - Text */}
      <div className="flex flex-col  text-right">
        <h1 className="text-8xl mb-10 font-extrabold text-red-600">
          Pizza{" "}
          <motion.span
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              ease: "linear",
              repeat: Infinity,
            }}
            className="inline-block"
          >
            🍕
          </motion.span>
        </h1>

        {/* Offer text */}
        <div className="flex flex-col text-red-600 font-bold space-y-5 items-end">
          {[
            { text: "ORDER NOW!", delay: 0.3, bg: "" },
            {
              text: "BUY 1 GET 1 FREE 🍕",
              delay: 0.5,
              bg: "bg-yellow-400 text-black px-4 py-2 rounded-xl",
            },
            // {
            //   text: "BY SANU’S PIZZA HOUSE 🍕",
            //   delay: 0.7,
            //   bg: "bg-yellow-400 text-black px-4 py-2 rounded-xl",
            // },
          ].map((item, index) => (
            <motion.h1
              key={index}
              initial={{ opacity: 0, x: 150 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: item.delay, duration: 0.7 }}
              className={`text-4xl md:text-5xl ${item.bg}`}
            >
              {item.text}
            </motion.h1>
          ))}
          <motion.button
            initial={{ opacity: 0, x: 150 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{duration: 1             , ease: "linear",
 }}
            
            className="bg-red-500 text-white w-70 text-7xl rounded-4xl p-4  hover:scale-110 transition-transform"
          >
            BUY
          </motion.button>
        </div>
      </div>

      {/* Left section - Image */}
      <motion.div
        initial={{ opacity: 1, x: 0 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        whileHover={{ scale: 1.2, rotate: -3 }}
        className="overflow-hidden rounded-4xl border-[5px] border-zinc-300 shadow-xl cursor-pointer"
      >
        <ViewTransition name={`page${id}`}>
          <Image
            src="/pizza.jpg"
            alt="pizza"
            width={1000}
            height={1000}
            className="object-cover w-150 h-150 rounded-4xl"
          />
        </ViewTransition>
      </motion.div>

      {/* Back / Close button */}
      <Link
        href="/"
        className="bg-red-500 p-5 h-20 w-20 text-white absolute top-10 right-10 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 rounded-full text-6xl flex justify-center items-center"
      >
        ×
      </Link>
    </div>
  );
}
