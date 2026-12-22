import React, { useState } from "react";
import Navbar from "./components/Navbar";

import Hero from "./components/Hero";
import CategoryBtn from "./components/CategoryBtn";
import ProductCard from "./components/ProductCard";
import CartUi from "./components/CartUi";

const App = () => {
  const products = [
  {
    "id": 1,
    "title": "Wireless Headphones",
    "price": 1249,
    "oldPrice": 2499,
    "description": "The Wireless Headphones delivers smooth performance, quick connectivity and dependable battery backup. Rated 4.8 by 449 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "wireless-headphones.png",
    "img": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.8,
      "count": 449
    },
    "sold": 515,
    "stock": 14,
    "badge": "Bestseller"
  },
  {
    "id": 2,
    "title": "Smart Watch",
    "price": 2299,
    "oldPrice": 4599,
    "description": "This Smart Watch keeps you connected at home, work and on the move. Rated 4.4 by 976 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "smart-watch.png",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.4,
      "count": 976
    },
    "sold": 4276,
    "stock": 32,
    "badge": "Bestseller"
  },
  {
    "id": 3,
    "title": "Bluetooth Speaker",
    "price": 1499,
    "oldPrice": 2139,
    "description": "Our Bluetooth Speaker offers crisp output, fast response and hassle-free setup. Rated 4.3 by 116 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "bluetooth-speaker.png",
    "img": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.3,
      "count": 116
    },
    "sold": 2091,
    "stock": 16,
    "badge": ""
  },
  {
    "id": 4,
    "title": "Wireless Mouse",
    "price": 699,
    "oldPrice": 999,
    "description": "Introducing the Wireless Mouse is ideal for work, entertainment and daily multitasking. Rated 4.7 by 171 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "wireless-mouse.png",
    "img": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.7,
      "count": 171
    },
    "sold": 1948,
    "stock": 79,
    "badge": "Bestseller"
  },
  {
    "id": 5,
    "title": "Mechanical Keyboard",
    "price": 2499,
    "oldPrice": 6249,
    "description": "Discover the Mechanical Keyboard combines smart features with a clean, modern design. Rated 3.9 by 271 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "mechanical-keyboard.png",
    "img": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 3.9,
      "count": 271
    },
    "sold": 501,
    "stock": 76,
    "badge": "New"
  },
  {
    "id": 6,
    "title": "USB-C Fast Charger",
    "price": 499,
    "oldPrice": 999,
    "description": "Choose the USB-C Fast Charger delivers smooth performance, quick connectivity and dependable battery backup. Rated 4.3 by 598 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "usb-c-fast-charger.png",
    "img": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.3,
      "count": 598
    },
    "sold": 1084,
    "stock": 78,
    "badge": "Sale"
  },
  {
    "id": 7,
    "title": "Power Bank 20000mAh",
    "price": 1299,
    "oldPrice": 2159,
    "description": "Try the Power Bank 20000mAh keeps you connected at home, work and on the move. Rated 3.9 by 629 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "power-bank-20000mah.png",
    "img": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 3.9,
      "count": 629
    },
    "sold": 1659,
    "stock": 52,
    "badge": "Bestseller"
  },
  {
    "id": 8,
    "title": "Noise Cancelling Earbuds",
    "price": 1799,
    "oldPrice": 2569,
    "description": "Enjoy the Noise Cancelling Earbuds offers crisp output, fast response and hassle-free setup. Rated 4.4 by 678 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "noise-cancelling-earbuds.png",
    "img": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.4,
      "count": 678
    },
    "sold": 1807,
    "stock": 68,
    "badge": ""
  },
  {
    "id": 9,
    "title": "Laptop Stand",
    "price": 899,
    "oldPrice": 1799,
    "description": "Experience the Laptop Stand is ideal for work, entertainment and daily multitasking. Rated 4.3 by 509 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "laptop-stand.png",
    "img": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.3,
      "count": 509
    },
    "sold": 3082,
    "stock": 43,
    "badge": "New"
  },
  {
    "id": 10,
    "title": "Webcam Full HD",
    "price": 1599,
    "oldPrice": 2659,
    "description": "Get the Webcam Full HD combines smart features with a clean, modern design. Rated 4.6 by 294 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "webcam-full-hd.png",
    "img": "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.6,
      "count": 294
    },
    "sold": 790,
    "stock": 78,
    "badge": "Sale"
  },
  {
    "id": 11,
    "title": "Smart LED Bulb",
    "price": 599,
    "oldPrice": 1499,
    "description": "Shop the Smart LED Bulb delivers smooth performance, quick connectivity and dependable battery backup. Rated 4.8 by 791 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "smart-led-bulb.png",
    "img": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.8,
      "count": 791
    },
    "sold": 3796,
    "stock": 41,
    "badge": "Bestseller"
  },
  {
    "id": 12,
    "title": "Portable SSD 512GB",
    "price": 3999,
    "oldPrice": 5709,
    "description": "Love the Portable SSD 512GB keeps you connected at home, work and on the move. Rated 4.4 by 213 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "portable-ssd-512gb.png",
    "img": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.4,
      "count": 213
    },
    "sold": 2922,
    "stock": 24,
    "badge": ""
  },
  {
    "id": 13,
    "title": "Gaming Controller",
    "price": 2799,
    "oldPrice": 6999,
    "description": "Pick the Gaming Controller offers crisp output, fast response and hassle-free setup. Rated 3.8 by 729 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "gaming-controller.png",
    "img": "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 3.8,
      "count": 729
    },
    "sold": 755,
    "stock": 76,
    "badge": "Sale"
  },
  {
    "id": 14,
    "title": "Tablet Sleeve Case",
    "price": 799,
    "oldPrice": 1599,
    "description": "Use the Tablet Sleeve Case is ideal for work, entertainment and daily multitasking. Rated 4.6 by 653 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "tablet-sleeve-case.png",
    "img": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.6,
      "count": 653
    },
    "sold": 4188,
    "stock": 79,
    "badge": ""
  },
  {
    "id": 15,
    "title": "WiFi Router Dual Band",
    "price": 1899,
    "oldPrice": 2709,
    "description": "Trust the WiFi Router Dual Band combines smart features with a clean, modern design. Rated 4.7 by 321 buyers.",
    "category": "Electronics",
    "sellerId": 1,
    "sellerName": "TechBazaar Official",
    "image": "wifi-router-dual-band.png",
    "img": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.7,
      "count": 321
    },
    "sold": 4003,
    "stock": 13,
    "badge": "Bestseller"
  },
  {
    "id": 16,
    "title": "Classic White T-Shirt",
    "price": 499,
    "oldPrice": 999,
    "description": "The Classic White T-Shirt offers a comfortable fit with fabric that feels soft all day. Rated 4.5 by 742 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "classic-white-t-shirt.png",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.5,
      "count": 742
    },
    "sold": 3770,
    "stock": 41,
    "badge": ""
  },
  {
    "id": 17,
    "title": "Slim Fit Jeans",
    "price": 1299,
    "oldPrice": 2599,
    "description": "This Slim Fit Jeans pairs easily with casual and semi-formal looks. Rated 3.8 by 517 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "slim-fit-jeans.png",
    "img": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 3.8,
      "count": 517
    },
    "sold": 3031,
    "stock": 26,
    "badge": "Bestseller"
  },
  {
    "id": 18,
    "title": "Travel Backpack",
    "price": 1299,
    "oldPrice": 3249,
    "description": "Our Travel Backpack keeps its shape and colour wash after wash. Rated 3.9 by 831 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "travel-backpack.png",
    "img": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 3.9,
      "count": 831
    },
    "sold": 2474,
    "stock": 21,
    "badge": "New"
  },
  {
    "id": 19,
    "title": "Running Shoes",
    "price": 1999,
    "oldPrice": 4999,
    "description": "Introducing the Running Shoes is lightweight, breathable and perfect for Indian weather. Rated 4.2 by 937 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "running-shoes.png",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.2,
      "count": 937
    },
    "sold": 4187,
    "stock": 15,
    "badge": "New"
  },
  {
    "id": 20,
    "title": "Cotton Hoodie",
    "price": 1099,
    "oldPrice": 2749,
    "description": "Discover the Cotton Hoodie adds a clean, confident touch to your wardrobe. Rated 4.2 by 329 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "cotton-hoodie.png",
    "img": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.2,
      "count": 329
    },
    "sold": 1241,
    "stock": 60,
    "badge": "Sale"
  },
  {
    "id": 21,
    "title": "Denim Jacket",
    "price": 1799,
    "oldPrice": 4499,
    "description": "Choose the Denim Jacket offers a comfortable fit with fabric that feels soft all day. Rated 4.9 by 744 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "denim-jacket.png",
    "img": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.9,
      "count": 744
    },
    "sold": 3236,
    "stock": 34,
    "badge": "New"
  },
  {
    "id": 22,
    "title": "Sunglasses UV400",
    "price": 899,
    "oldPrice": 1279,
    "description": "Try the Sunglasses UV400 pairs easily with casual and semi-formal looks. Rated 4.0 by 282 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "sunglasses-uv400.png",
    "img": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.0,
      "count": 282
    },
    "sold": 2031,
    "stock": 6,
    "badge": ""
  },
  {
    "id": 23,
    "title": "Leather Wallet",
    "price": 749,
    "oldPrice": 1249,
    "description": "Enjoy the Leather Wallet keeps its shape and colour wash after wash. Rated 4.1 by 49 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "leather-wallet.png",
    "img": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.1,
      "count": 49
    },
    "sold": 1313,
    "stock": 58,
    "badge": "Sale"
  },
  {
    "id": 24,
    "title": "Analog Wrist Watch",
    "price": 1499,
    "oldPrice": 2999,
    "description": "Experience the Analog Wrist Watch is lightweight, breathable and perfect for Indian weather. Rated 4.8 by 752 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "analog-wrist-watch.png",
    "img": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.8,
      "count": 752
    },
    "sold": 4342,
    "stock": 11,
    "badge": ""
  },
  {
    "id": 25,
    "title": "Baseball Cap",
    "price": 399,
    "oldPrice": 999,
    "description": "Get the Baseball Cap adds a clean, confident touch to your wardrobe. Rated 4.2 by 448 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "baseball-cap.png",
    "img": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.2,
      "count": 448
    },
    "sold": 968,
    "stock": 66,
    "badge": ""
  },
  {
    "id": 26,
    "title": "Formal Shirt",
    "price": 999,
    "oldPrice": 1429,
    "description": "Shop the Formal Shirt offers a comfortable fit with fabric that feels soft all day. Rated 4.0 by 258 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "formal-shirt.png",
    "img": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.0,
      "count": 258
    },
    "sold": 3729,
    "stock": 25,
    "badge": "Bestseller"
  },
  {
    "id": 27,
    "title": "Track Pants",
    "price": 849,
    "oldPrice": 1699,
    "description": "Love the Track Pants pairs easily with casual and semi-formal looks. Rated 4.5 by 149 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "track-pants.png",
    "img": "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.5,
      "count": 149
    },
    "sold": 121,
    "stock": 77,
    "badge": "New"
  },
  {
    "id": 28,
    "title": "Sneakers Casual",
    "price": 1699,
    "oldPrice": 2429,
    "description": "Pick the Sneakers Casual keeps its shape and colour wash after wash. Rated 4.8 by 673 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "sneakers-casual.png",
    "img": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.8,
      "count": 673
    },
    "sold": 328,
    "stock": 14,
    "badge": "New"
  },
  {
    "id": 29,
    "title": "Winter Sweater",
    "price": 1399,
    "oldPrice": 3499,
    "description": "Use the Winter Sweater is lightweight, breathable and perfect for Indian weather. Rated 4.0 by 303 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "winter-sweater.png",
    "img": "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.0,
      "count": 303
    },
    "sold": 2965,
    "stock": 51,
    "badge": ""
  },
  {
    "id": 30,
    "title": "Tote Bag Canvas",
    "price": 649,
    "oldPrice": 929,
    "description": "Trust the Tote Bag Canvas adds a clean, confident touch to your wardrobe. Rated 3.9 by 544 buyers.",
    "category": "Fashion",
    "sellerId": 2,
    "sellerName": "StyleKart Fashion",
    "image": "tote-bag-canvas.png",
    "img": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 3.9,
      "count": 544
    },
    "sold": 3937,
    "stock": 66,
    "badge": ""
  },
  {
    "id": 31,
    "title": "Ceramic Coffee Mug",
    "price": 349,
    "oldPrice": 699,
    "description": "The Ceramic Coffee Mug brings warmth and order to your living space. Rated 3.9 by 149 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "ceramic-coffee-mug.png",
    "img": "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 3.9,
      "count": 149
    },
    "sold": 2926,
    "stock": 38,
    "badge": ""
  },
  {
    "id": 32,
    "title": "Table Lamp Warm Light",
    "price": 899,
    "oldPrice": 1499,
    "description": "This Table Lamp Warm Light is easy to clean and made for daily Indian homes. Rated 4.4 by 255 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "table-lamp-warm-light.png",
    "img": "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.4,
      "count": 255
    },
    "sold": 4447,
    "stock": 51,
    "badge": "New"
  },
  {
    "id": 33,
    "title": "Cotton Bedsheet Double",
    "price": 1199,
    "oldPrice": 1709,
    "description": "Our Cotton Bedsheet Double combines durability with a neat, modern finish. Rated 4.6 by 350 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "cotton-bedsheet-double.png",
    "img": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.6,
      "count": 350
    },
    "sold": 865,
    "stock": 38,
    "badge": "Sale"
  },
  {
    "id": 34,
    "title": "Non-Stick Frying Pan",
    "price": 999,
    "oldPrice": 1659,
    "description": "Introducing the Non-Stick Frying Pan saves space while making everyday tasks simpler. Rated 4.2 by 273 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "non-stick-frying-pan.png",
    "img": "https://images.unsplash.com/photo-1584990347449-a2d4c2c044a9?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.2,
      "count": 273
    },
    "sold": 4482,
    "stock": 74,
    "badge": "Sale"
  },
  {
    "id": 35,
    "title": "Electric Kettle 1.8L",
    "price": 1199,
    "oldPrice": 1999,
    "description": "Discover the Electric Kettle 1.8L adds comfort and style to any room corner. Rated 4.5 by 852 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "electric-kettle-18l.png",
    "img": "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.5,
      "count": 852
    },
    "sold": 1718,
    "stock": 35,
    "badge": ""
  },
  {
    "id": 36,
    "title": "Wall Clock Modern",
    "price": 749,
    "oldPrice": 1249,
    "description": "Choose the Wall Clock Modern brings warmth and order to your living space. Rated 4.0 by 549 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "wall-clock-modern.png",
    "img": "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.0,
      "count": 549
    },
    "sold": 3032,
    "stock": 8,
    "badge": "Bestseller"
  },
  {
    "id": 37,
    "title": "Storage Box Set of 3",
    "price": 599,
    "oldPrice": 1199,
    "description": "Try the Storage Box Set of 3 is easy to clean and made for daily Indian homes. Rated 4.3 by 243 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "storage-box-set-of-3.png",
    "img": "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.3,
      "count": 243
    },
    "sold": 5077,
    "stock": 49,
    "badge": ""
  },
  {
    "id": 38,
    "title": "Cushion Cover Set",
    "price": 499,
    "oldPrice": 999,
    "description": "Enjoy the Cushion Cover Set combines durability with a neat, modern finish. Rated 4.9 by 418 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "cushion-cover-set.png",
    "img": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.9,
      "count": 418
    },
    "sold": 779,
    "stock": 33,
    "badge": "Bestseller"
  },
  {
    "id": 39,
    "title": "Dinner Set 12 Pieces",
    "price": 1799,
    "oldPrice": 2999,
    "description": "Experience the Dinner Set 12 Pieces saves space while making everyday tasks simpler. Rated 4.3 by 390 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "dinner-set-12-pieces.png",
    "img": "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.3,
      "count": 390
    },
    "sold": 1794,
    "stock": 66,
    "badge": "Bestseller"
  },
  {
    "id": 40,
    "title": "Water Bottle Steel 1L",
    "price": 549,
    "oldPrice": 1369,
    "description": "Get the Water Bottle Steel 1L adds comfort and style to any room corner. Rated 4.8 by 397 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "water-bottle-steel-1l.png",
    "img": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.8,
      "count": 397
    },
    "sold": 814,
    "stock": 20,
    "badge": ""
  },
  {
    "id": 41,
    "title": "Desk Organizer",
    "price": 449,
    "oldPrice": 749,
    "description": "Shop the Desk Organizer brings warmth and order to your living space. Rated 4.3 by 227 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "desk-organizer.png",
    "img": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.3,
      "count": 227
    },
    "sold": 3674,
    "stock": 47,
    "badge": "Bestseller"
  },
  {
    "id": 42,
    "title": "Curtain Pair Cotton",
    "price": 1099,
    "oldPrice": 2749,
    "description": "Love the Curtain Pair Cotton is easy to clean and made for daily Indian homes. Rated 4.3 by 806 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "curtain-pair-cotton.png",
    "img": "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.3,
      "count": 806
    },
    "sold": 815,
    "stock": 25,
    "badge": "New"
  },
  {
    "id": 43,
    "title": "Air Freshener Diffuser",
    "price": 699,
    "oldPrice": 1159,
    "description": "Pick the Air Freshener Diffuser combines durability with a neat, modern finish. Rated 3.8 by 649 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "air-freshener-diffuser.png",
    "img": "https://images.unsplash.com/photo-1602874801007-bd458bb1d8b6?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 3.8,
      "count": 649
    },
    "sold": 3932,
    "stock": 23,
    "badge": ""
  },
  {
    "id": 44,
    "title": "Kitchen Knife Set",
    "price": 1299,
    "oldPrice": 2599,
    "description": "Use the Kitchen Knife Set saves space while making everyday tasks simpler. Rated 4.0 by 606 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "kitchen-knife-set.png",
    "img": "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.0,
      "count": 606
    },
    "sold": 1193,
    "stock": 7,
    "badge": "Bestseller"
  },
  {
    "id": 45,
    "title": "Floor Mat Anti-Skid",
    "price": 399,
    "oldPrice": 569,
    "description": "Trust the Floor Mat Anti-Skid adds comfort and style to any room corner. Rated 4.4 by 187 buyers.",
    "category": "Home",
    "sellerId": 3,
    "sellerName": "HomeNest Living",
    "image": "floor-mat-anti-skid.png",
    "img": "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.4,
      "count": 187
    },
    "sold": 3673,
    "stock": 29,
    "badge": "New"
  },
  {
    "id": 46,
    "title": "Phone Cover Matte",
    "price": 299,
    "oldPrice": 429,
    "description": "The Phone Cover Matte protects and organises your essentials on the go. Rated 4.1 by 344 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "phone-cover-matte.png",
    "img": "https://images.unsplash.com/photo-1601593346740-925612772716?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.1,
      "count": 344
    },
    "sold": 4225,
    "stock": 35,
    "badge": "Sale"
  },
  {
    "id": 47,
    "title": "Tempered Glass Guard",
    "price": 199,
    "oldPrice": 399,
    "description": "This Tempered Glass Guard is lightweight, sturdy and easy to carry anywhere. Rated 4.4 by 899 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "tempered-glass-guard.png",
    "img": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.4,
      "count": 899
    },
    "sold": 1193,
    "stock": 12,
    "badge": "Sale"
  },
  {
    "id": 48,
    "title": "Braided Charging Cable",
    "price": 249,
    "oldPrice": 619,
    "description": "Our Braided Charging Cable fits smoothly into your daily routine and travel kit. Rated 4.5 by 879 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "braided-charging-cable.png",
    "img": "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.5,
      "count": 879
    },
    "sold": 4353,
    "stock": 58,
    "badge": "New"
  },
  {
    "id": 49,
    "title": "Laptop Bag 15.6 Inch",
    "price": 1199,
    "oldPrice": 1999,
    "description": "Introducing the Laptop Bag 15.6 Inch offers reliable quality at a pocket-friendly price. Rated 4.4 by 64 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "laptop-bag-156-inch.png",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.4,
      "count": 64
    },
    "sold": 3725,
    "stock": 28,
    "badge": "Bestseller"
  },
  {
    "id": 50,
    "title": "Keychain Leather",
    "price": 199,
    "oldPrice": 329,
    "description": "Discover the Keychain Leather is a small essential that makes a big difference daily. Rated 4.0 by 529 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "keychain-leather.png",
    "img": "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.0,
      "count": 529
    },
    "sold": 5191,
    "stock": 20,
    "badge": "Bestseller"
  },
  {
    "id": 51,
    "title": "Umbrella Foldable",
    "price": 449,
    "oldPrice": 899,
    "description": "Choose the Umbrella Foldable protects and organises your essentials on the go. Rated 4.6 by 588 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "umbrella-foldable.png",
    "img": "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.6,
      "count": 588
    },
    "sold": 4670,
    "stock": 66,
    "badge": "Bestseller"
  },
  {
    "id": 52,
    "title": "Waterproof Shoe Cover",
    "price": 349,
    "oldPrice": 499,
    "description": "Try the Waterproof Shoe Cover is lightweight, sturdy and easy to carry anywhere. Rated 4.1 by 328 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "waterproof-shoe-cover.png",
    "img": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.1,
      "count": 328
    },
    "sold": 465,
    "stock": 17,
    "badge": ""
  },
  {
    "id": 53,
    "title": "Travel Pouch Organizer",
    "price": 399,
    "oldPrice": 569,
    "description": "Enjoy the Travel Pouch Organizer fits smoothly into your daily routine and travel kit. Rated 4.6 by 979 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "travel-pouch-organizer.png",
    "img": "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.6,
      "count": 979
    },
    "sold": 639,
    "stock": 61,
    "badge": "Sale"
  },
  {
    "id": 54,
    "title": "Hair Dryer Compact",
    "price": 999,
    "oldPrice": 1659,
    "description": "Experience the Hair Dryer Compact offers reliable quality at a pocket-friendly price. Rated 4.6 by 508 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "hair-dryer-compact.png",
    "img": "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.6,
      "count": 508
    },
    "sold": 4282,
    "stock": 73,
    "badge": ""
  },
  {
    "id": 55,
    "title": "Electric Trimmer",
    "price": 899,
    "oldPrice": 1499,
    "description": "Get the Electric Trimmer is a small essential that makes a big difference daily. Rated 4.6 by 942 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "electric-trimmer.png",
    "img": "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.6,
      "count": 942
    },
    "sold": 2246,
    "stock": 76,
    "badge": "New"
  },
  {
    "id": 56,
    "title": "Yoga Mat 6mm",
    "price": 699,
    "oldPrice": 1749,
    "description": "Shop the Yoga Mat 6mm protects and organises your essentials on the go. Rated 4.0 by 169 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "yoga-mat-6mm.png",
    "img": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.0,
      "count": 169
    },
    "sold": 3334,
    "stock": 61,
    "badge": "Sale"
  },
  {
    "id": 57,
    "title": "Dumbbell Pair 5kg",
    "price": 1299,
    "oldPrice": 1859,
    "description": "Love the Dumbbell Pair 5kg is lightweight, sturdy and easy to carry anywhere. Rated 4.5 by 483 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "dumbbell-pair-5kg.png",
    "img": "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.5,
      "count": 483
    },
    "sold": 719,
    "stock": 32,
    "badge": "Sale"
  },
  {
    "id": 58,
    "title": "Skipping Rope",
    "price": 299,
    "oldPrice": 429,
    "description": "Pick the Skipping Rope fits smoothly into your daily routine and travel kit. Rated 4.8 by 203 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "skipping-rope.png",
    "img": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.8,
      "count": 203
    },
    "sold": 3119,
    "stock": 23,
    "badge": "Sale"
  },
  {
    "id": 59,
    "title": "Resistance Bands Set",
    "price": 499,
    "oldPrice": 829,
    "description": "Use the Resistance Bands Set offers reliable quality at a pocket-friendly price. Rated 4.9 by 269 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "resistance-bands-set.png",
    "img": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.9,
      "count": 269
    },
    "sold": 891,
    "stock": 55,
    "badge": ""
  },
  {
    "id": 60,
    "title": "Mini Backpack Sling",
    "price": 799,
    "oldPrice": 1329,
    "description": "Trust the Mini Backpack Sling is a small essential that makes a big difference daily. Rated 4.9 by 897 buyers.",
    "category": "Accessories",
    "sellerId": 4,
    "sellerName": "CartNest Essentials",
    "image": "mini-backpack-sling.png",
    "img": "https://images.unsplash.com/photo-1491637639811-9f9693c1c69f?w=600&q=80&auto=format&fit=crop",
    "rating": {
      "rate": 4.9,
      "count": 897
    },
    "sold": 1952,
    "stock": 25,
    "badge": ""
  }
];

  let [ProductData , setProductData] = useState(products)
  let [Category , setCategory] = useState("All")
  let [SortType , setSortType] = useState("fetured")
  
  let ChangeCategory = Category === "All" ? ProductData : ProductData.filter((val) => val.category === Category)
  
  let SortedProduct = [...ChangeCategory] 
  if(SortType === "low-to-high"){SortedProduct.sort((a , b) => a.price - b.price )}
  else if(SortType === "high-to-low"){SortedProduct.sort((a , b) => b.price - a.price )}
  else if(SortType === "low-to-high-rating"){SortedProduct.sort((a , b) => b.rating.rate - a.rating.rate )}

  return (
    <div>
      <Navbar />
      <div className="h-full bg-[#fdf9f4]  relative pl-60 pr-60 pt-6"><CartUi/></div>

      <div className="h-full bg-[#fdf9f4] relative pl-28 pr-28 pt-6">
          <Hero />
          <CategoryBtn Category={Category} SortType={SortType} setSortType={setSortType} setCategory={setCategory} />

          <div className="grid grid-cols-4 gap-2">
            {
            SortedProduct.map((val)=>{
              return <ProductCard key={val.id} val={val}/>
            })
          }
          </div>


          
            
          





      </div>
    </div>
  );
};

export default App;
