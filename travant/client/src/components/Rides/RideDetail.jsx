import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const Header = ({ goBack, title }) => (
  <div className="flex items-center gap-4 px-6 py-4 bg-white border-b border-gray-border flex-shrink-0">
    <button onClick={goBack} className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all">←</button>
    <h1 className="text-lg font-bold text-navy">{title}</h1>
  </div>
);

export default function RideDetail({ navigate, goBack, pageData }) {
  const { ride, goodsKg } = pageData || {};
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);
  const [error, setError] = useState('');

  if (!ride) return <div className="flex items-center justify-center h-screen"><p>No ride data</p></div>;

  const dept = new Date(ride.departureDate);
  const owner = ride.owner || {};
  const isOwn = user?._id === owner._id || user?.id === owner._id;

  const handleBook = async () => {
    setLoading(true); setError('');
    try {
      await axios.post(`/api/rides/${ride._id}/book`, { goodsKg: parseInt(goodsKg)||0 });
      setBooked(true);
    } catch (e) { setError(e.response?.data?.message || 'Booking failed'); }
    setLoading(false);
  };

  if (booked) return (
    <div className="flex flex-col h-screen w-screen animate-fade-in">
      <Header goBack={() => navigate('dashboard')} title="Booking Sent"/>
      <div className="flex-1 flex flex-col items-center justify-center gap-5 px-8 text-center">
        <div className="w-24 h-24 rounded-3xl bg-yellow-light flex items-center justify-center text-5xl">⏳</div>
        <h2 className="text-2xl font-bold text-navy">Waiting for Approval</h2>
        <p className="text-gray-500">Your booking request has been sent to <strong>{owner.firstName}</strong>. You'll be notified once they approve.</p>
        <div className="rounded-2xl px-5 py-4 w-full" style={{background:'#FFF9E0',border:'1px solid #FFD600'}}>
          <p className="text-yellow-800 text-sm">⚠️ Do not make payment until the owner confirms your booking.</p>
        </div>
        <div className="flex gap-3 w-full max-w-sm">
          <button onClick={() => navigate('chat', { rideId: ride._id, ownerId: owner._id, ownerName: `${owner.firstName} ${owner.lastName}` })} className="btn-outline">
            💬 Chat with Owner
          </button>
          <button onClick={() => navigate('dashboard')} className="btn-primary">Dashboard</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen w-screen animate-slide-in-right">
      <Header goBack={goBack} title="Ride Details"/>
      <div className="flex-1 overflow-y-auto px-6 py-6 max-w-2xl mx-auto w-full">

        {/* Route header */}
        <div className="card mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex flex-col items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-green-primary"/>
              <div className="w-0.5 h-10 bg-gray-200"/>
              <div className="w-3 h-3 rounded-full bg-navy"/>
            </div>
            <div className="flex-1">
              <p className="font-bold text-navy text-lg">{ride.from?.city}</p>
              <p className="font-bold text-navy text-lg mt-4">{ride.to?.city}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-600">{dept.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</p>
              <p className="text-xs text-gray-400 mt-1">{dept.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</p>
            </div>
          </div>
        </div>

        {/* Owner details */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-3">Truck Owner</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center text-white font-bold text-lg">
              {owner.firstName?.[0]}{owner.lastName?.[0]}
            </div>
            <div className="flex-1">
              <p className="font-bold text-navy">{owner.firstName} {owner.lastName}</p>
              <p className="text-sm text-gray-400">{owner.phone || owner.email || 'Contact via chat'}</p>
              <div className="flex items-center gap-1 mt-1">
                {'★★★★☆'.split('').map((s,i)=><span key={i} className="text-yellow-400 text-sm">{s}</span>)}
                <span className="text-xs text-gray-400 ml-1">4.2</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-bg rounded-xl p-3">
              <p className="text-xs text-gray-400 mb-1">Vehicle</p>
              <p className="font-semibold text-navy text-sm">{ride.vehicleType || 'Truck'}</p>
            </div>
            <div className="bg-gray-bg rounded-xl p-3">
              <p className="text-xs text-gray-400 mb-1">Available Space</p>
              <p className="font-semibold text-navy text-sm">{ride.spaceKg} kg</p>
            </div>
          </div>
        </div>

        {/* Goods summary */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-3">Your Goods</h3>
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">Goods weight</span>
            <span className="font-bold text-navy">{goodsKg} kg</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-gray-500">Space available</span>
            <span className={`font-bold ${parseInt(goodsKg) <= ride.spaceKg ? 'text-green-primary' : 'text-red-500'}`}>
              {parseInt(goodsKg) <= ride.spaceKg ? '✅ Fits' : '❌ Exceeds limit'}
            </span>
          </div>
        </div>

        {/* Notes */}
        {ride.notes && (
          <div className="card mb-4">
            <h3 className="font-bold text-navy mb-2">Owner Notes</h3>
            <p className="text-gray-600 text-sm">{ride.notes}</p>
          </div>
        )}

        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">{error}</div>}

        {isOwn ? (
          <div className="bg-blue-50 border border-blue-200 text-blue-600 text-sm px-4 py-3 rounded-xl mb-4">This is your own ride.</div>
        ) : (
          <div className="flex gap-3 mb-8">
            <button onClick={() => navigate('chat', { rideId: ride._id, ownerId: owner._id, ownerName: `${owner.firstName} ${owner.lastName}` })} className="btn-outline">
              💬 Chat
            </button>
            <button onClick={handleBook} disabled={loading || parseInt(goodsKg) > ride.spaceKg} className="btn-primary">
              {loading ? 'Sending...' : '✅ Select This Ride'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
