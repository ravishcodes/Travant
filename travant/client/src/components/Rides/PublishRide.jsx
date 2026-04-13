import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api';
import CityAutocomplete from '../Autocomplete';

const Header = ({ goBack, title }) => (
  <div className="flex items-center gap-4 px-6 py-4 bg-white border-b border-gray-border flex-shrink-0">
    <button onClick={goBack} className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all">←</button>
    <h1 className="text-lg font-bold text-navy">{title}</h1>
  </div>
);

export default function PublishRide({ navigate, goBack }) {
  const [form, setForm] = useState({
    from: "", to: "", seats: 1, spaceKg: '', departureDate: '', departureTime: '',
    vehicleType: 'Truck', notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [fromCoordinates, setFromCoordinates] = useState(null);
  const [marker, setMarker] = useState(null);

  const { isLoaded: mapLoaded, loadError: mapLoadError } = useLoadScript({
    googleMapsApiKey: 'AIzaSyB53zi18PtGIQj6yFCd2E_TQs0eKvcs_Vg',
    libraries: ['places'],
  });

  const set = (k, v) => { setForm(f => ({...f,[k]:v})); setErrors(e=>({...e,[k]:''})); };

  const adjust = (k, delta) => {
    const val = (parseInt(form[k])||0) + delta;
    if (k==='seats' && val >= 1 && val <= 20) set(k, val);
    if (k==='spaceKg' && val >= 0 && val <= 50000) set(k, val);
  };

  useEffect(() => {
    if (!mapLoaded || !form.from.trim()) return;
    if (!window.google || !window.google.maps) return;

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: `${form.from}, India` }, (results, status) => {
      if (status === 'OK' && results[0]) {
        const location = results[0].geometry.location;
        const coords = { lat: location.lat(), lng: location.lng() };
        setFromCoordinates(coords);
        setMarker(coords);
      }
    });
  }, [form.from, mapLoaded]);

  const validate = () => {
    const e = {};
    if (!form.from.trim()) e.from = 'Departure city required';
    if (!form.to.trim())   e.to   = 'Destination city required';
    if (!form.departureDate) e.departureDate = 'Departure date required';
    if (!form.spaceKg || parseInt(form.spaceKg) <= 0) e.spaceKg = 'Available space in kg required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const departureDate = new Date(`${form.departureDate}T${form.departureTime||'08:00'}`);
      await axios.post('/api/rides', {
        type: 'publish',
        from: {
          city: form.from,
          ...(marker ? { coordinates: [marker.lng, marker.lat] } : {}),
        },
        to:   { city: form.to },
        seats: form.seats,
        spaceKg: parseInt(form.spaceKg),
        departureDate,
        vehicleType: form.vehicleType,
        notes: form.notes,
      });
      setSuccess(true);
    } catch (e) { setErrors({api: e.response?.data?.message || 'Failed to publish'}); }
    setLoading(false);
  };

  if (success) return (
    <div className="flex flex-col h-screen w-screen animate-fade-in">
      <Header goBack={goBack} title="Publish a Ride"/>
      <div className="flex-1 flex flex-col items-center justify-center gap-6 px-8">
        <div className="w-24 h-24 rounded-3xl bg-green-light flex items-center justify-center text-5xl">✅</div>
        <h2 className="text-2xl font-bold text-navy text-center">Ride Published!</h2>
        <p className="text-gray-500 text-center">Your ride from <strong>{form.from}</strong> to <strong>{form.to}</strong> is now visible to consumers.</p>
        <div className="flex gap-3 w-full max-w-sm">
          <button onClick={() => navigate('my-rides')} className="btn-primary">View My Rides</button>
          <button onClick={() => navigate('dashboard')} className="btn-outline">Dashboard</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen w-screen animate-slide-in-right">
      <Header goBack={goBack} title="🚛 Publish a Ride"/>
      <div className="flex-1 overflow-y-auto px-6 py-6 max-w-2xl mx-auto w-full">

        {/* Route */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-4">Route Details</h3>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex flex-col items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-green-primary"/>
              <div className="w-0.5 h-8 bg-gray-200"/>
              <div className="w-3 h-3 rounded-full bg-navy"/>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <div>
  <CityAutocomplete
    value={form.from || ""}
    onChange={(value) => set("from", value)}
    placeholder="Leaving from (city)"
  />
  {errors.from && <p className="error-text">{errors.from}</p>}
</div>

<div>
  <CityAutocomplete
    value={form.to || ""}
    onChange={(value) => set("to", value)}
    placeholder="Going to (city)"
  />
  {errors.to && <p className="error-text">{errors.to}</p>}
</div>
            </div>
          </div>
        </div>

        {/* Pickup location map */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-4">Pickup Location</h3>
          <p className="text-xs text-gray-400 mb-4">Tap or drag the marker to select your exact pickup spot in the city.</p>
          {!mapLoaded ? (
            <div className="rounded-2xl border border-gray-border bg-gray-50 h-72 flex items-center justify-center text-gray-500">Loading map…</div>
          ) : mapLoadError ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">Map failed to load. Continue with city name only.</div>
          ) : (
            <GoogleMap
              mapContainerStyle={{ width: '100%', height: '280px', borderRadius: '24px' }}
              center={fromCoordinates || { lat: 20.5937, lng: 78.9629 }}
              zoom={fromCoordinates ? 12 : 5}
              onClick={(e) => {
                const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
                setMarker(pos);
                setFromCoordinates(pos);
              }}
            >
              {marker && (
                <Marker
                  position={marker}
                  draggable
                  onDragEnd={(e) => {
                    const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
                    setMarker(pos);
                    setFromCoordinates(pos);
                  }}
                />
              )}
            </GoogleMap>
          )}
          {marker && (
            <p className="text-xs text-gray-500 mt-3">Marker set at {marker.lat.toFixed(4)}, {marker.lng.toFixed(4)}</p>
          )}
        </div>

        {/* Date & Time */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-4">Departure</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Date *</label>
              <input type="date" className={`input-field mt-1 ${errors.departureDate?'border-red-400':''}`}
                value={form.departureDate} onChange={e=>set('departureDate',e.target.value)} min={new Date().toISOString().split('T')[0]}/>
              {errors.departureDate && <p className="error-text">{errors.departureDate}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Time</label>
              <input type="time" className="input-field mt-1" value={form.departureTime} onChange={e=>set('departureTime',e.target.value)}/>
            </div>
          </div>
        </div>

        {/* Capacity */}
        <div className="card mb-4">
          

          

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Available Space (Litre) *</label>
            <div className="flex items-center gap-4">
              <button onClick={()=>adjust('spaceKg',-50)} className="w-10 h-10 rounded-xl border border-gray-border text-xl font-bold flex items-center justify-center hover:bg-gray-100 transition-all">−</button>
              <div className="flex-1">
                <input type="number" className={`input-field text-center text-xl font-bold ${errors.spaceKg?'border-red-400':''}`}
                  value={form.spaceKg} onChange={e=>set('spaceKg',e.target.value)} placeholder="500"/>
                {errors.spaceKg && <p className="error-text">{errors.spaceKg}</p>}
              </div>
              <button onClick={()=>adjust('spaceKg',50)} className="w-10 h-10 rounded-xl border border-gray-border text-xl font-bold flex items-center justify-center hover:bg-gray-100 transition-all">+</button>
            </div>
            <p className="text-xs text-gray-400 mt-1 text-center">Enter available cargo space in your truck</p>
          </div>
        </div>

        {/* Vehicle */}
        <div className="card mb-4">
          <h3 className="font-bold text-navy mb-3">Vehicle Type</h3>
          <div className="grid grid-cols-3 gap-3">
            {['Mini Truck','Truck','Large Truck'].map(v => (
              <button key={v} onClick={()=>set('vehicleType',v)}
                className={`py-3 px-2 rounded-xl border text-xs font-semibold transition-all ${form.vehicleType===v?'border-green-primary text-green-primary bg-green-light':'border-gray-border text-gray-500 hover:border-gray-400'}`}>
                🚛 {v}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="card mb-6">
          <h3 className="font-bold text-navy mb-3">Additional Notes</h3>
          <textarea className="input-field resize-none" rows={3} placeholder="Any restrictions, contact details, route stops..." value={form.notes} onChange={e=>set('notes',e.target.value)}/>
        </div>

        {errors.api && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">{errors.api}</div>}

        <button onClick={handleSubmit} disabled={loading} className="btn-primary mb-8">
          {loading ? 'Publishing...' : '🚛 Publish Ride'}
        </button>
      </div>
    </div>
  );
}
