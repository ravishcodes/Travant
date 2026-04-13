import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

export default function ProfileSetup({ navigate }) {
  const { updateUser } = useAuth();
  const [step, setStep] = useState(1); // 1=personal, 2=location
  const [form, setForm] = useState({ firstName:'', lastName:'', dob:'', city:'', address:'' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);

  const set = (k, v) => { setForm(f => ({...f,[k]:v})); setErrors(e=>({...e,[k]:''})); };

  const validateStep1 = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.lastName.trim())  e.lastName  = 'Last name is required';
    if (!form.dob)              e.dob       = 'Date of birth is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const getLocation = () => {
    setLocLoading(true);
    navigator.geolocation?.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
          const data = await res.json();
          const city = data.address?.city || data.address?.town || data.address?.village || '';
          const address = data.display_name || '';
          setForm(f => ({...f, city, address, coordinates:[lng, lat]}));
        } catch { setForm(f => ({...f, city:'', address:'Location detected'})); }
        setLocLoading(false);
      },
      () => { setLocLoading(false); setErrors(e=>({...e, location:'Could not get location. Please enter manually.'})); }
    );
  };

  const handleSubmit = async () => {
    if (!form.city.trim()) {
      setErrors(e => ({ ...e, city: 'City is required' }));
      return;
    }

    setLoading(true);
    try {
      const payload = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        dob: form.dob,
        city: form.city.trim(),
        address: form.address.trim(),
        coordinates: form.coordinates,
      };
      const { data } = await axios.put('/api/user/profile', payload);
      updateUser(data);
      navigate('dashboard');
    } catch (e) { setErrors({api: e.response?.data?.message || 'Failed to save'}); }
    setLoading(false);
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center" style={{background:'linear-gradient(135deg,#F5F6FA,#E8F7EF)'}}>
      <div className="bg-white rounded-3xl shadow-lg border border-gray-border w-full max-w-xl p-10">
        {/* Progress */}
        <div className="flex items-center gap-3 mb-8">
          {[1,2].map(s => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step >= s ? 'bg-green-primary text-white' : 'bg-gray-100 text-gray-400'}`}>{s}</div>
              {s < 2 && <div className={`flex-1 h-1 rounded-full transition-all ${step > s ? 'bg-green-primary' : 'bg-gray-200'}`}/>}
            </div>
          ))}
        </div>

        {step === 1 && (
          <>
            <h2 className="text-2xl font-bold text-navy mb-1">Tell us about yourself</h2>
            <p className="text-gray-500 text-sm mb-6">Complete your profile to get started</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">First Name *</label>
                <input className={`input-field mt-1 ${errors.firstName?'border-red-400':''}`} placeholder="Rajesh" value={form.firstName} onChange={e=>set('firstName',e.target.value)}/>
                {errors.firstName && <p className="error-text">{errors.firstName}</p>}
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Last Name *</label>
                <input className={`input-field mt-1 ${errors.lastName?'border-red-400':''}`} placeholder="Kumar" value={form.lastName} onChange={e=>set('lastName',e.target.value)}/>
                {errors.lastName && <p className="error-text">{errors.lastName}</p>}
              </div>
            </div>

            <div className="mb-6">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Date of Birth *</label>
              <input type="date" className={`input-field mt-1 ${errors.dob?'border-red-400':''}`} value={form.dob} onChange={e=>set('dob',e.target.value)} max={new Date().toISOString().split('T')[0]}/>
              {errors.dob && <p className="error-text">{errors.dob}</p>}
            </div>

            <button onClick={() => { if(validateStep1()) setStep(2); }} className="btn-primary">Continue →</button>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-2xl font-bold text-navy mb-1">Your location 📍</h2>
            <p className="text-gray-500 text-sm mb-6">We use this to show rides near you</p>

            <button onClick={getLocation} disabled={locLoading}
              className="w-full py-3 rounded-xl border-2 border-dashed border-green-primary text-green-primary font-semibold text-sm mb-4 hover:bg-green-light transition-all flex items-center justify-center gap-2">
              {locLoading ? '⏳ Getting location...' : '📍 Use My Current Location'}
            </button>

            {errors.location && <p className="error-text mb-3">{errors.location}</p>}

            <div className="mb-4">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">City *</label>
              <input className={`input-field mt-1 ${errors.city ? 'border-red-400' : ''}`} placeholder="Delhi" value={form.city} onChange={e=>set('city',e.target.value)}/>
              {errors.city && <p className="error-text">{errors.city}</p>}
            </div>
            <div className="mb-6">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Area / Address</label>
              <input className="input-field mt-1" placeholder="Lajpat Nagar, New Delhi" value={form.address} onChange={e=>set('address',e.target.value)}/>
            </div>

            {errors.api && <p className="error-text mb-3">{errors.api}</p>}

            <div className="flex gap-3">
              <button onClick={()=>setStep(1)} className="btn-outline">← Back</button>
              <button onClick={handleSubmit} disabled={loading} className="btn-primary">{loading?'Saving...':'Complete Setup →'}</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
