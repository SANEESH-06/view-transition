import { NextResponse } from "next/server";

export async function GET() {
  const menuItems = [
    { id: 1, name: "Pizza", img: "/pizza.jpg", path: "/pizza-purchase" },
    { id: 2, name: "Burger", img: "/burger.jpg", path: "/burger" },
    { id: 3, name: "Sandwich", img: "/sandwich.jpg", path: "/sandwich" },
    { id: 4, name: "Garlic Bread", img: "/Garlicbread.jpg", path: "/garlic-bread" },
    { id: 5, name: "Burrito", img: "/burrito.jpg", path: "/burrito" },
    { id: 6, name: "Tacos", img: "/Tacos.jpg", path: "/tacos" },
    { id: 7, name: "Hot Dog", img: "/hotdog.jpg", path: "/hotdog" },
  ];

  return NextResponse.json(menuItems);
}
