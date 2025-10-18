import React, { useMemo, useState } from 'react';
import { FiList, FiShoppingCart, FiTrash2, FiPlus, FiUpload } from 'react-icons/fi';
import { addCustomProduct, deleteCustomProduct, getCustomProducts, getOrders } from '../utils/storage.js';

function Section({ title, children }) {
  return (
    <section className="bg-emerald-900/40 border border-emerald-800 rounded-2xl p-6 shadow-xl">
      <h2 className="text-xl font-bold text-emerald-100 mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default function Admin() {
  const [tab, setTab] = useState('add');
  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-emerald-950 to-emerald-900">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-emerald-100">Admin Panel</h1>
          <div className="inline-flex bg-emerald-900/60 rounded-full p-1 border border-emerald-800">
            <TabButton active={tab==='add'} onClick={()=>setTab('add')} icon={<FiPlus />} label="Add Item" />
            <TabButton active={tab==='list'} onClick={()=>setTab('list')} icon={<FiList />} label="List Items" />
            <TabButton active={tab==='orders'} onClick={()=>setTab('orders')} icon={<FiShoppingCart />} label="Orders" />
          </div>
        </div>

        {tab === 'add' && <AddItem />}
        {tab === 'list' && <ListItems />}
        {tab === 'orders' && <Orders />}
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} className={`px-4 py-2 rounded-full inline-flex items-center gap-2 ${active ? 'bg-emerald-600 text-white' : 'text-emerald-300 hover:text-white'}`}>
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function AddItem() {
  const [form, setForm] = useState({ name: '', description: '', category: '', price: '', imageUrl: '' });
  const [preview, setPreview] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    const id = 'CUST-' + Math.random().toString(36).slice(2, 9);
    addCustomProduct({ ...form, id, price: Number(form.price) });
    setForm({ name: '', description: '', category: '', price: '', imageUrl: '' });
    setPreview('');
    alert('Item added');
  };

  return (
    <Section title="Add New Item">
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-emerald-200 text-sm">Name</label>
          <input className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-900/40 border border-emerald-800 text-emerald-100" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/>
        </div>
        <div>
          <label className="text-emerald-200 text-sm">Category</label>
          <input className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-900/40 border border-emerald-800 text-emerald-100" value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))}/>
        </div>
        <div className="md:col-span-2">
          <label className="text-emerald-200 text-sm">Description</label>
          <textarea className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-900/40 border border-emerald-800 text-emerald-100" rows={3} value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/>
        </div>
        <div>
          <label className="text-emerald-200 text-sm">Price</label>
          <input type="number" className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-900/40 border border-emerald-800 text-emerald-100" value={form.price} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/>
        </div>
        <div>
          <label className="text-emerald-200 text-sm">Image URL</label>
          <input className="w-full mt-1 px-3 py-2 rounded-xl bg-emerald-900/40 border border-emerald-800 text-emerald-100" value={form.imageUrl} onChange={e=>{setForm(f=>({...f,imageUrl:e.target.value})); setPreview(e.target.value);}}/>
        </div>
        {preview && (
          <div className="md:col-span-2 flex items-center gap-4">
            <img src={preview} alt="preview" className="h-24 rounded-xl border border-emerald-800" />
          </div>
        )}
        <div className="md:col-span-2 flex justify-end">
          <button className="px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold inline-flex items-center gap-2">
            <FiUpload /> Save Item
          </button>
        </div>
      </form>
    </Section>
  );
}

function ListItems() {
  const [tick, setTick] = useState(0);
  const items = useMemo(() => getCustomProducts(), [tick]);
  const remove = (id) => { deleteCustomProduct(id); setTick(t => t+1); };
  return (
    <Section title="All Items">
      {items.length === 0 ? (
        <p className="text-emerald-300">No custom items yet. Add one in the Add tab.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(p => (
            <div key={p.id} className="bg-emerald-900/40 border border-emerald-800 rounded-2xl overflow-hidden">
              <div className="h-36 bg-emerald-950 flex items-center justify-center">
                {p.imageUrl ? <img src={p.imageUrl} alt="" className="object-contain max-h-full" /> : <div className="w-20 h-20 border-2 border-dashed border-emerald-700 rounded-xl" />}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-emerald-100 font-bold">{p.name}</div>
                    <div className="text-emerald-400 text-sm">{p.category}</div>
                  </div>
                  <div className="text-emerald-300 font-semibold">₹{p.price}</div>
                </div>
                <div className="mt-3 flex justify-end gap-2">
                  <button onClick={()=>remove(p.id)} className="px-3 py-2 rounded-xl bg-red-600/20 text-red-300 hover:bg-red-600/30 inline-flex items-center gap-2"><FiTrash2 />Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

function Orders() {
  const orders = getOrders();
  return (
    <Section title="Orders">
      {orders.length === 0 ? (
        <p className="text-emerald-300">No orders yet. Place one from the shop.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="text-emerald-300">
              <tr>
                <th className="text-left p-3">ID</th>
                <th className="text-left p-3">Customer</th>
                <th className="text-left p-3">Total</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="border-t border-emerald-800 text-emerald-100">
                  <td className="p-3">{o.id}</td>
                  <td className="p-3">{o.customer?.name}</td>
                  <td className="p-3">₹{Number(o.total).toFixed(2)}</td>
                  <td className="p-3">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Section>
  );
}
