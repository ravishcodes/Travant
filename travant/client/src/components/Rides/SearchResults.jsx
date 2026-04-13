import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Header = ({ goBack, title }) => (
  <div className="flex items-center gap-4 px-6 py-4 bg-white border-b border-gray-border flex-shrink-0">
    <button onClick={goBack} className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all">&larr;</button>
    <h1 className="text-lg font-bold text-navy">{title}</h1>
  </div>
);

const RideCard = ({ ride, onSelect }) => {
  const dept = new Date(ride.departureDate);
  return (
    <div onClick={() => onSelect(ride)} className="card cursor-pointer hover:shadow-md hover:border-green-primary transition-all duration-200 mb-3">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-green-light flex items-center justify-center text-xl">Truck</div>
          <div>
            <p className="font-bold text-navy">{ride.owner?.firstName} {ride.owner?.lastName}</p>
            <p className="text-xs text-gray-400">{ride.vehicleType || 'Truck'}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold text-white px-3 py-1 rounded-full" style={{ background: '#33B668' }}>
            {ride.spaceKg} kg free
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 py-3 border-y border-gray-100 mb-3">
        <div className="flex flex-col items-center gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-green-primary" />
          <div className="w-0.5 h-6 bg-gray-200" />
          <div className="w-2.5 h-2.5 rounded-full bg-navy" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-sm text-navy">{ride.from?.city}</p>
          <p className="font-semibold text-sm text-navy mt-3">{ride.to?.city}</p>
        </div>
        <div className="text-right text-xs text-gray-400">
          <p>{dept.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</p>
          <p className="mt-3">{dept.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-400">{ride.notes || 'No special notes'}</div>
        <div className="flex items-center gap-1 text-green-primary font-semibold text-sm">
          View details <span>&rarr;</span>
        </div>
      </div>
    </div>
  );
};

const MapView = ({ from, to }) => (
  <div className="relative rounded-2xl overflow-hidden" style={{ height: '220px', background: 'linear-gradient(135deg,#0A1628,#12452B)' }}>
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(51,182,104,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(51,182,104,0.5) 1px,transparent 1px)', backgroundSize: '30px 30px' }} />
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 220" preserveAspectRatio="none">
      <path d="M 60 160 Q 150 80 200 100 Q 280 130 340 60" stroke="#33B668" strokeWidth="3" fill="none" strokeDasharray="8 4" opacity="0.8" />
      <circle cx="60" cy="160" r="8" fill="#33B668" />
      <circle cx="340" cy="60" r="8" fill="#FFD600" />
      <circle cx="60" cy="160" r="16" fill="rgba(51,182,104,0.2)" />
      <circle cx="340" cy="60" r="16" fill="rgba(255,214,0,0.2)" />
      <circle cx="200" cy="100" r="5" fill="white" opacity="0.6" />
      <text x="70" y="185" fill="#33B668" fontSize="12" fontFamily="Inter" fontWeight="700">{from}</text>
      <text x="310" y="52" fill="#FFD600" fontSize="12" fontFamily="Inter" fontWeight="700">{to}</text>
    </svg>
    <div className="absolute bottom-3 right-3 bg-white/10 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full border border-white/20">
      Approx. route
    </div>
  </div>
);

export default function SearchResults({ navigate, goBack, pageData }) {
  const { from = '', to = '', date = '', goodsKg = '' } = pageData || {};
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams({ from, to });
    if (date) params.set('date', date);

    axios.get(`/api/rides/search?${params.toString()}`)
      .then((r) => setRides(r.data))
      .catch(() => setRides([]))
      .finally(() => setLoading(false));
  }, [from, to, date]);

  return (
    <div className="flex flex-col h-screen w-screen animate-slide-in-right">
      <Header goBack={goBack} title={`${from} -> ${to}`} />

      <div className="flex-1 overflow-y-auto">
        <div className="px-6 pt-6 pb-4">
          <MapView from={from} to={to} />
        </div>

        <div className="px-6 pb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="font-bold text-navy">{loading ? 'Searching...' : `${rides.length} ride${rides.length !== 1 ? 's' : ''} found`}</p>
            <div className="text-xs text-gray-400">Goods: {goodsKg} kg</div>
          </div>
        </div>

        <div className="px-6 pb-6">
          {loading && (
            <div className="flex flex-col items-center py-16 gap-3">
              <div className="w-12 h-12 rounded-full border-4 border-green-primary border-t-transparent animate-spin" />
              <p className="text-gray-500">Finding trucks on your route...</p>
            </div>
          )}

          {!loading && rides.length === 0 && (
            <div className="flex flex-col items-center py-16 gap-4 text-center">
              <div className="text-6xl">Ride</div>
              <h3 className="text-xl font-bold text-navy">No rides found</h3>
              <p className="text-gray-500 text-sm max-w-xs">No trucks are currently going from {from} to {to}. Try a different date or check back later.</p>
              <button onClick={goBack} className="btn-outline max-w-xs">&larr; Change Search</button>
            </div>
          )}

          {!loading && rides.map((ride) => (
            <RideCard key={ride._id} ride={ride} onSelect={(r) => navigate('ride-detail', { ride: r, goodsKg })} />
          ))}
        </div>
      </div>
    </div>
  );
}
