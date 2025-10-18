import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import BannerHome from './components/BannerHome.jsx'
import Footer from './components/Footer.jsx'
import CartPage from './components/CartPage.jsx'
import Checkout from './components/Checkout.jsx'
import ContactUs from './components/ContactUs.jsx'
import MyOrders from './components/MyOrders.jsx'
import Items from './components/Items.jsx'
import Admin from './components/Admin.jsx'

function Home() {
  return (
    <main className="min-h-screen pt-20">
      <section className="relative overflow-hidden">
        <BannerHome />
      </section>
    </main>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-slate-950 to-emerald-950">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<Items />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/myorders" element={<MyOrders />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}