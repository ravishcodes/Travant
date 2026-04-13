import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

const getMessageKey = (msg) => msg?._id || `${msg?.sender?._id || msg?.sender}-${msg?.createdAt}-${msg?.text}`;

const Header = ({ goBack, name, isList = false }) => (
  <div className="flex items-center gap-4 px-6 py-4 bg-white border-b border-gray-border flex-shrink-0">
    <button onClick={goBack} className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all">&larr;</button>
    <div>
      <p className="font-bold text-navy text-lg">{isList ? 'Messages' : name}</p>
      {!isList && <p className="text-xs text-green-primary">Online</p>}
    </div>
  </div>
);

const ConversationItem = ({ ride, user, onSelect }) => {
  const isOwner = ride.owner._id === user._id;
  const otherParty = isOwner ? ride.bookings[0]?.consumer : ride.owner;

  if (!otherParty) return null;

  return (
    <button
      onClick={() => onSelect(ride, otherParty)}
      className="w-full p-4 bg-white rounded-xl border border-gray-border hover:border-green-primary transition-all text-left"
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center text-white font-bold">
          {otherParty.firstName?.[0]}{otherParty.lastName?.[0]}
        </div>
        <div className="flex-1">
          <p className="font-semibold text-navy">{otherParty.firstName} {otherParty.lastName}</p>
          <p className="text-sm text-gray-500">
            {ride.from.city} → {ride.to.city} • {new Date(ride.departureDate).toLocaleDateString()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">{ride.status}</p>
        </div>
      </div>
    </button>
  );
};

export default function ChatPage({ navigate, goBack, pageData }) {
  const { rideId, ownerName } = pageData || {};
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [socket, setSocket] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef(null);

  // If no rideId, show conversation list
  useEffect(() => {
    if (!rideId) {
      axios.get('/api/rides/my').then((r) => {
        const allRides = [...r.data.published, ...r.data.booked];
        // Filter rides that have bookings (potential conversations)
        const ridesWithBookings = allRides.filter(ride =>
          ride.bookings && ride.bookings.length > 0
        );
        setConversations(ridesWithBookings);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [rideId]);

  const room = `ride_${rideId}`;

  useEffect(() => {
    if (!rideId) return;

    const s = io('http://localhost:5000');
    s.emit('join_room', room);
    s.on('receive_message', (msg) => {
      setMessages((prev) => {
        const key = getMessageKey(msg);
        return prev.some((item) => getMessageKey(item) === key) ? prev : [...prev, msg];
      });
    });
    setSocket(s);
    return () => s.disconnect();
  }, [room, rideId]);

  useEffect(() => {
    if (!rideId) return;
    axios.get(`/api/chat/${room}`).then((r) => setMessages(r.data)).catch(() => {});
  }, [room, rideId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    try {
      const { data } = await axios.post(`/api/chat/${room}`, { text: trimmed });
      socket?.emit('send_message', data);
      setText('');
    } catch {}
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const selectConversation = (ride, otherParty) => {
    navigate('chat', {
      rideId: ride._id,
      ownerName: `${otherParty.firstName} ${otherParty.lastName}`
    });
  };

  const myId = user?._id || user?.id;

  // Show conversation list if no specific ride selected
  if (!rideId) {
    return (
      <div className="flex flex-col h-screen w-screen animate-slide-in-right">
        <Header goBack={goBack} isList={true} />

        <div className="flex-1 overflow-y-auto px-6 py-6" style={{ background: '#F5F6FA' }}>
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500">Loading conversations...</p>
            </div>
          ) : conversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
              <div className="text-4xl">💬</div>
              <p className="text-gray-500">No conversations yet</p>
              <p className="text-gray-400 text-sm">Start chatting with truck owners or consumers after booking rides!</p>
            </div>
          ) : (
            <div className="space-y-3">
              <h3 className="font-semibold text-navy mb-4">Your Conversations</h3>
              {conversations.map((ride) => (
                <ConversationItem
                  key={ride._id}
                  ride={ride}
                  user={user}
                  onSelect={selectConversation}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Show specific chat conversation
  return (
    <div className="flex flex-col h-screen w-screen animate-slide-in-right">
      <Header goBack={goBack} name={ownerName || 'Truck Owner'} />

      <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3" style={{ background: '#F5F6FA' }}>
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
            <div className="text-4xl">💬</div>
            <p className="text-gray-500 text-sm">No messages yet. Say hello!</p>
          </div>
        )}
        {messages.map((msg, i) => {
          const senderId = msg.sender?._id || msg.sender;
          const isMe = senderId === myId || senderId?.toString() === myId?.toString();
          return (
            <div key={msg._id || i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-xs rounded-2xl px-4 py-3 ${
                  isMe ? 'rounded-br-md text-white' : 'rounded-bl-md bg-white border border-gray-border text-navy'
                }`}
                style={isMe ? { background: 'linear-gradient(135deg,#33B668,#12452B)' } : {}}
              >
                {!isMe && <p className="text-xs font-bold text-green-primary mb-1">{msg.sender?.firstName || ownerName}</p>}
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1 ${isMe ? 'text-white/60' : 'text-gray-400'}`}>
                  {new Date(msg.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="flex-shrink-0 bg-white border-t border-gray-border p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKey}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-border focus:border-green-primary focus:outline-none"
          />
          <button
            onClick={send}
            disabled={!text.trim()}
            className="px-6 py-3 rounded-xl bg-green-primary text-white font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
