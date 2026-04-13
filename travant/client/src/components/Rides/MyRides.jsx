import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const getUserId = (value) => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value._id || value.id || '';
};

const Header = ({ goBack }) => (
  <div className="flex items-center gap-4 px-6 py-4 bg-white border-b border-gray-border flex-shrink-0">
    <button onClick={goBack} className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all">&larr;</button>
    <h1 className="text-lg font-bold text-navy">My Rides</h1>
  </div>
);

const statusColors = {
  active: { bg: '#E8F7EF', text: '#12452B', label: 'Active' },
  pending: { bg: '#FFF9E0', text: '#92400E', label: 'Pending' },
  approved: { bg: '#E8F7EF', text: '#12452B', label: 'Approved' },
  rejected: { bg: '#FEE2E2', text: '#991B1B', label: 'Rejected' },
  full: { bg: '#F3F4F6', text: '#374151', label: 'Full' },
  completed: { bg: '#EEF2FF', text: '#3730A3', label: 'Completed' },
  cancelled: { bg: '#FEE2E2', text: '#991B1B', label: 'Cancelled' },
};

export default function MyRides({ goBack, navigate }) {
  const { user } = useAuth();
  const [tab, setTab] = useState('published');
  const [data, setData] = useState({ published: [], booked: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/rides/my')
      .then((r) => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleApproval = async (rideId, bookingId, status) => {
    try {
      await axios.put(`/api/rides/${rideId}/booking/${bookingId}`, { status });
      const r = await axios.get('/api/rides/my');
      setData(r.data);
    } catch (e) {
      alert(e.response?.data?.message || 'Error');
    }
  };

  const RideRow = ({ ride, type }) => {
    const dept = new Date(ride.departureDate);
    const sc = statusColors[ride.status] || statusColors.active;
    const currentUserId = getUserId(user);
    const myBookings = ride.bookings?.filter((booking) => getUserId(booking.consumer)?.toString() === currentUserId?.toString()) || [];

    return (
      <div className="card mb-3">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-navy">{ride.from?.city}</span>
              <span className="text-gray-400">&rarr;</span>
              <span className="font-bold text-navy">{ride.to?.city}</span>
            </div>
            <p className="text-xs text-gray-400">
              {dept.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })} ·{' '}
              {dept.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: sc.bg, color: sc.text }}>
            {sc.label}
          </span>
        </div>

        <div className="flex gap-4 text-sm text-gray-500 border-t border-gray-100 pt-3">
          {ride.spaceKg && <span>{ride.spaceKg} kg space</span>}
          {ride.vehicleType && <span>{ride.vehicleType}</span>}
        </div>

        {type === 'published' && ride.bookings?.length > 0 && (
          <div className="mt-3 border-t border-gray-100 pt-3">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
              Booking Requests ({ride.bookings.length})
            </p>
            {ride.bookings.map((b) => {
              const bs = statusColors[b.status] || statusColors.pending;
              return (
                <div key={b._id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-navy">{b.consumer?.firstName} {b.consumer?.lastName}</p>
                    <p className="text-xs text-gray-400">{b.goodsKg} kg · {b.consumer?.phone || b.consumer?.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: bs.bg, color: bs.text }}>
                      {bs.label}
                    </span>
                    {b.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApproval(ride._id, b._id, 'approved')}
                          className="text-xs bg-green-primary text-white px-3 py-1 rounded-lg hover:bg-green-medium transition-all"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleApproval(ride._id, b._id, 'rejected')}
                          className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200 transition-all"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {type === 'booked' && (
          <div className="mt-3 border-t border-gray-100 pt-3">
            <p className="text-xs text-gray-400">Owner: <strong>{ride.owner?.firstName} {ride.owner?.lastName}</strong></p>
            {myBookings.map((b) => {
              const bs = statusColors[b.status] || statusColors.pending;
              return (
                <div key={b._id} className="mt-2 flex items-center gap-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: bs.bg, color: bs.text }}>
                    Your booking: {bs.label}
                  </span>
                  <button
                    onClick={() => navigate('chat', { rideId: ride._id, ownerId: ride.owner?._id, ownerName: `${ride.owner?.firstName} ${ride.owner?.lastName}` })}
                    className="text-xs text-green-primary font-semibold hover:underline"
                  >
                    Chat
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen w-screen animate-slide-in-right">
      <Header goBack={goBack} />

      <div className="flex bg-white border-b border-gray-border px-6">
        {['published', 'booked'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-all ${tab === t ? 'border-green-primary text-green-primary' : 'border-transparent text-gray-400'}`}
          >
            {t === 'published' ? 'Published Rides' : 'Booked Rides'}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-10 h-10 rounded-full border-4 border-green-primary border-t-transparent animate-spin" />
          </div>
        ) : (
          <>
            {tab === 'published' && (data.published.length === 0 ? (
              <div className="flex flex-col items-center py-16 gap-4 text-center">
                <div className="text-5xl">Ride</div>
                <h3 className="text-xl font-bold text-navy">No published rides</h3>
                <p className="text-gray-500 text-sm">Publish a ride to start earning from your truck's empty space.</p>
                <button onClick={() => navigate('publish-ride')} className="btn-primary max-w-xs">+ Publish a Ride</button>
              </div>
            ) : data.published.map((r) => <RideRow key={r._id} ride={r} type="published" />))}

            {tab === 'booked' && (data.booked.length === 0 ? (
              <div className="flex flex-col items-center py-16 gap-4 text-center">
                <div className="text-5xl">Box</div>
                <h3 className="text-xl font-bold text-navy">No booked rides</h3>
                <p className="text-gray-500 text-sm">Search for a truck going your route and book your first shipment.</p>
                <button onClick={() => navigate('search-ride')} className="btn-primary max-w-xs">Find a Truck</button>
              </div>
            ) : data.booked.map((r) => <RideRow key={r._id} ride={r} type="booked" />))}
          </>
        )}
      </div>
    </div>
  );
}
