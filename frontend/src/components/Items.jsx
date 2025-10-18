import React, { useMemo, useState } from 'react';
import { FiPlus, FiMinus, FiSearch } from 'react-icons/fi';
import { products, categories } from '../assets/dummyData.jsx';
import { getCustomProducts } from '../utils/storage.js';
import { useCart } from '../CartContext.jsx';

export default function Items() {
  const { addItem } = useCart();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const allProducts = useMemo(() => {
    const customs = getCustomProducts().map(p => ({ ...p, image: p.imageUrl }));
    return [...products, ...customs];
  }, []);

  const filtered = useMemo(() => {
    return allProducts.filter(p => {
      const matchQ = !query || p.name.toLowerCase().includes(query.toLowerCase());
      const matchC = activeCategory === 'All' || p.category === activeCategory;
      return matchQ && matchC;
    });
  }, [allProducts, query, activeCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 to-emerald-950 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-100">Shop Groceries</h1>
          <p className="text-emerald-300 mt-2">Premium selection with modern vibes</p>
        </div>

        <div className="max-w-2xl mx-auto mb-8 relative">
          <input
            className="w-full py-3 pl-12 pr-4 rounded-2xl bg-emerald-900/40 text-emerald-100 border border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-inner"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400" />
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-10">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-4 py-2 rounded-full border ${activeCategory === 'All' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-transparent text-emerald-300 border-emerald-700'} transition`}
          >
            All
          </button>
          {categories.map(c => (
            <button
              key={c.name}
              onClick={() => setActiveCategory(c.name)}
              className={`px-4 py-2 rounded-full border ${activeCategory === c.name ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-transparent text-emerald-300 border-emerald-700'} transition`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(p => (
            <ProductCard key={`${p.id}-${p.name}`} product={p} onAdd={(q=1)=> addItem({ id: p.id, name: p.name, price: p.price, imageUrl: p.image }, q)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="bg-emerald-900/40 border border-emerald-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-emerald-900/50 transition-all">
      <div className="h-44 bg-emerald-950 flex items-center justify-center">
        {product.image ? (
          <img src={product.image} alt={product.name} className="object-contain max-h-full" />
        ) : (
          <div className="w-24 h-24 rounded-xl bg-emerald-800 border-2 border-dashed border-emerald-700" />
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <h3 className="font-bold text-emerald-50 truncate mr-2">{product.name}</h3>
          <span className="text-emerald-300 font-semibold">₹{product.price}</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="inline-flex items-center bg-emerald-700/50 rounded-full">
            <button className="p-2" onClick={() => setQty(q => Math.max(1, q-1))}><FiMinus /></button>
            <span className="px-3 font-bold">{qty}</span>
            <button className="p-2" onClick={() => setQty(q => q+1)}><FiPlus /></button>
          </div>
          <button onClick={() => onAdd(qty)} className="px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-md hover:from-emerald-600 hover:to-teal-700">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
