import React, { useState } from 'react';
import CityAutocomplete from '../Autocomplete';

const Header = ({ goBack, title }) => (
  <div className="flex items-center gap-4 px-6 py-4 bg-white border-b border-gray-border flex-shrink-0">
    <button onClick={goBack} className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all">←</button>
    <h1 className="text-lg font-bold text-navy">{title}</h1>
  </div>
);

export default function SearchRide({ navigate, goBack }) {
  const [form, setForm] = useState({ 
    from:'', to:'', date:'', goodsKg:'', neededSpaceLitre:'', 
    cargoType: 'any', expectedPricePerKg: '' 
  });
  const [errors, setErrors] = useState({});

  const set = (k,v) => { setForm(f=>({...f,[k]:v})); setErrors(e=>({...e,[k]:''})); };

  const adjustKg = (delta) => {
    const val = Math.max(1, (parseInt(form.goodsKg)||0) + delta);
    set('goodsKg', val);
  };

  const adjustLitre = (delta) => {
    const val = Math.max(0, (parseInt(form.neededSpaceLitre)||0) + delta);
    set('neededSpaceLitre', val);
  };

  const selectCargoType = (type) => {
    set('cargoType', type);
  };

  const validate = () => {
    const e = {};
    if (!form.from.trim()) e.from = 'Where are you sending from?';
    if (!form.to.trim())   e.to   = 'Where are you sending to?';
    if (!form.goodsKg || parseInt(form.goodsKg) <= 0) e.goodsKg = 'Enter weight of goods in kg';
    if (form.neededSpaceLitre && parseInt(form.neededSpaceLitre) < 0) e.neededSpaceLitre = 'Space cannot be negative';
    if (form.expectedPricePerKg && parseFloat(form.expectedPricePerKg) < 0) e.expectedPricePerKg = 'Price cannot be negative';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSearch = () => {
    if (!validate()) return;
    navigate('search-results', { 
      from: form.from, 
      to: form.to, 
      date: form.date, 
      goodsKg: form.goodsKg,
      neededSpaceLitre: form.neededSpaceLitre,
      cargoType: form.cargoType,
      expectedPricePerKg: form.expectedPricePerKg
    });
  };

  return (
    <div className="flex flex-col h-screen w-screen animate-slide-in-right">
      <Header goBack={goBack} title="📦 Ship Goods"/>
      <div className="flex-1 overflow-y-auto px-6 py-6 max-w-2xl mx-auto w-full">

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-navy mb-1">Find a truck on your route</h2>
          <p className="text-gray-500 text-sm">Search for trucks that are already going your way</p>
        </div>

        {/* Route card */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-4">Route</h3>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex flex-col items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-green-primary"/>
              <div className="w-0.5 h-8 bg-gray-200"/>
              <div className="w-3 h-3 rounded-full bg-navy"/>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <div>
                <CityAutocomplete
                  value={form.from}
                  onChange={(value) => set('from', value)}
                  placeholder="Pickup city"
                />
                {errors.from && <p className="error-text">{errors.from}</p>}
              </div>
              <div>
                <CityAutocomplete
                  value={form.to}
                  onChange={(value) => set('to', value)}
                  placeholder="Delivery city"
                />
                {errors.to && <p className="error-text">{errors.to}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Date */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-3">Preferred Date</h3>
          <input type="date" className="input-field" value={form.date} onChange={e=>set('date',e.target.value)} min={new Date().toISOString().split('T')[0]}/>
          <p className="text-xs text-gray-400 mt-1">Leave blank to see all available rides</p>
        </div>

        {/* Goods weight */}
        <div className="card mb-8">
          <h3 className="font-bold text-navy mb-4">Goods Weight (kg) *</h3>
          <div className="flex items-center gap-4">
            <button onClick={()=>adjustKg(-10)} className="w-12 h-12 rounded-xl border border-gray-border text-2xl font-bold flex items-center justify-center hover:bg-gray-100 transition-all">−</button>
            <div className="flex-1">
              <input type="number" className={`input-field text-center text-2xl font-bold ${errors.goodsKg?'border-red-400':''}`}
                value={form.goodsKg} onChange={e=>set('goodsKg',e.target.value)} placeholder="0"/>
            </div>
            <button onClick={()=>adjustKg(10)} className="w-12 h-12 rounded-xl border border-gray-border text-2xl font-bold flex items-center justify-center hover:bg-gray-100 transition-all">+</button>
          </div>
          {errors.goodsKg && <p className="error-text text-center mt-1">{errors.goodsKg}</p>}
          <p className="text-xs text-gray-400 mt-2 text-center">Total weight of goods you want to ship</p>
        </div>

        {/* Needed space */}
        <div className="card mb-8">
          <h3 className="font-bold text-navy mb-4">Needed Space (litre)</h3>
          <div className="flex items-center gap-4">
            <button onClick={()=>adjustLitre(-50)} className="w-12 h-12 rounded-xl border border-gray-border text-2xl font-bold flex items-center justify-center hover:bg-gray-100 transition-all">−</button>
            <div className="flex-1">
              <input type="number" className={`input-field text-center text-2xl font-bold ${errors.neededSpaceLitre?'border-red-400':''}`}
                value={form.neededSpaceLitre} onChange={e=>set('neededSpaceLitre',e.target.value)} placeholder="0"/>
            </div>
            <button onClick={()=>adjustLitre(50)} className="w-12 h-12 rounded-xl border border-gray-border text-2xl font-bold flex items-center justify-center hover:bg-gray-100 transition-all">+</button>
          </div>
          {errors.neededSpaceLitre && <p className="error-text text-center mt-1">{errors.neededSpaceLitre}</p>}
          <p className="text-xs text-gray-400 mt-2 text-center">Volume of space needed for your goods (optional)</p>
        </div>

        {/* Cargo Type */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-4">Cargo Type</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'any', label: 'Any', icon: '📦' },
              { id: 'furniture', label: 'Furniture', icon: '🪑' },
              { id: 'food', label: 'Food', icon: '🍎' },
              { id: 'electronics', label: 'Electronics', icon: '📱' },
              { id: 'fragile', label: 'Fragile', icon: '🥚' },
              { id: 'documents', label: 'Documents', icon: '📄' },
              { id: 'clothing', label: 'Clothing', icon: '👕' },
              { id: 'machinery', label: 'Machinery', icon: '⚙️' },
            ].map(type => (
              <button
                key={type.id}
                onClick={() => selectCargoType(type.id)}
                className={`p-3 rounded-xl border-2 text-left transition-all ${
                  form.cargoType === type.id
                    ? 'border-green-primary bg-green-50 text-green-primary'
                    : 'border-gray-border hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{type.icon}</span>
                  <span className="font-medium">{type.label}</span>
                </div>
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-3">Select the type of goods you're shipping</p>
        </div>

        {/* Expected Price */}
        <div className="card mb-8">
          <h3 className="font-bold text-navy mb-4">Expected Price per kg</h3>
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-lg"></span>
            <input
              type="number"
              className={`input-field pl-10 ${errors.expectedPricePerKg?'border-red-400':''}`}
              value={form.expectedPricePerKg}
              onChange={e=>set('expectedPricePerKg',e.target.value)}
              placeholder="0"
              step="1"
              min="0"
            />
          </div>
          {errors.expectedPricePerKg && <p className="error-text mt-1">{errors.expectedPricePerKg}</p>}
          <p className="text-xs text-gray-400 mt-2">How much are you willing to pay per kg? (optional)</p>
        </div>

        {/* Safety tip */}
        <div className="rounded-2xl px-5 py-4 flex items-start gap-3 mb-6"
          style={{background:'#FFF9E0', border:'1px solid #FFD600'}}>
          <span className="text-xl">💡</span>
          <p className="text-yellow-800 text-sm">Travant matches your goods with trucks already traveling your route — <strong>no extra fuel cost, lower price!</strong></p>
        </div>

        <button onClick={handleSearch} className="btn-primary">
          🔍 Search Trucks
        </button>
      </div>
    </div>
  );
}
