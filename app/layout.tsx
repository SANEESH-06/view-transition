"use client";

import "./globals.css";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useSearchParams } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import React, { startTransition, useState, useTransition } from "react";
import { ViewTransition } from "react";
import { menuitem } from "framer-motion/client";
import menuItems from "@/app/page"
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "1";


  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden bg-zinc-100`}
      >
        <ViewTransition name={`page${pathname}`} >
          <div
          >
            {children}
          </div>
        </ViewTransition>


      </body>
    </html>
  );
}
