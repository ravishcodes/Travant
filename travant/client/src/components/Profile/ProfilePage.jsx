import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const Header = ({ goBack }) => (
  <div className="flex items-center gap-4 px-6 py-4 bg-white border-b border-gray-border flex-shrink-0">
    <button onClick={goBack} className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all">←</button>
    <h1 className="text-lg font-bold text-navy">My Profile</h1>
  </div>
);

export default function ProfilePage({ goBack }) {
  const { user, updateUser, logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ firstName: user?.firstName||'', lastName: user?.lastName||'', city: user?.location?.city||'', address: user?.location?.address||'' });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const handleSave = async () => {
    setLoading(true);
    try {
      const { data } = await axios.put('/api/user/profile', form);
      updateUser(data);
      setEditing(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) { alert(e.response?.data?.message||'Error'); }
    setLoading(false);
  };

  const dob = user?.dob ? new Date(user.dob).toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'}) : '—';

  return (
    <div className="flex flex-col h-screen w-screen animate-slide-in-right">
      <Header goBack={goBack}/>
      <div className="flex-1 overflow-y-auto px-6 py-6 max-w-xl mx-auto w-full">

        {/* Avatar */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-3xl bg-navy flex items-center justify-center text-white font-black text-3xl mb-3 shadow-lg">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <h2 className="text-xl font-bold text-navy">{user?.firstName} {user?.lastName}</h2>
          <p className="text-gray-400 text-sm">{user?.email || user?.phone}</p>
          {saved && <p className="text-green-primary text-sm font-semibold mt-1">✅ Profile saved!</p>}
        </div>

        {/* Info card */}
        <div className="card mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-navy">Personal Information</h3>
            <button onClick={() => setEditing(!editing)}
              className={`text-sm font-semibold px-4 py-1.5 rounded-xl transition-all ${editing?'bg-gray-100 text-gray-600':'bg-green-light text-green-primary'}`}>
              {editing ? '✕ Cancel' : '✏️ Edit'}
            </button>
          </div>

          {editing ? (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">First Name</label>
                  <input className="input-field mt-1" value={form.firstName} onChange={e=>set('firstName',e.target.value)}/>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Last Name</label>
                  <input className="input-field mt-1" value={form.lastName} onChange={e=>set('lastName',e.target.value)}/>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">City</label>
                <input className="input-field mt-1" value={form.city} onChange={e=>set('city',e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Address</label>
                <input className="input-field mt-1" value={form.address} onChange={e=>set('address',e.target.value)}/>
              </div>
              <button onClick={handleSave} disabled={loading} className="btn-primary">{loading?'Saving...':'Save Changes'}</button>
            </div>
          ) : (
            <div className="flex flex-col gap-0">
              {[
                {label:'Full Name', value:`${user?.firstName} ${user?.lastName}`},
                {label:'Email',     value: user?.email || '—'},
                {label:'Phone',     value: user?.phone || '—'},
                {label:'Date of Birth', value: dob},
                {label:'City',      value: user?.location?.city || '—'},
                {label:'Address',   value: user?.location?.address || '—'},
              ].map(r => (
                <div key={r.label} className="flex items-start justify-between py-3 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-400 w-32 flex-shrink-0">{r.label}</span>
                  <span className="text-sm font-semibold text-navy text-right">{r.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Account actions */}
        <div className="card mb-6">
          <h3 className="font-bold text-navy mb-4">Account</h3>
          <button onClick={logout} className="w-full py-3 rounded-xl border border-red-200 text-red-500 font-semibold text-sm hover:bg-red-50 transition-all">
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}
