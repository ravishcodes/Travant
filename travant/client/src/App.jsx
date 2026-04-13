import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Splash from './components/Splash/Splash';
import AuthPage from './components/Auth/AuthPage';
import ProfileSetup from './components/Auth/ProfileSetup';
import Dashboard from './components/Dashboard/Dashboard';
import PublishRide from './components/Rides/PublishRide';
import SearchRide from './components/Rides/SearchRide';
import SearchResults from './components/Rides/SearchResults';
import RideDetail from './components/Rides/RideDetail';
import MyRides from './components/Rides/MyRides';
import ProfilePage from './components/Profile/ProfilePage';
import ChatPage from './components/Chat/ChatPage';

export default function App() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState('splash');
  const [pageData, setPageData] = useState({});
  const [history, setHistory] = useState([]);

  const navigate = (to, data = {}) => {
    setHistory(h => [...h, page]);
    setPageData(data);
    setPage(to);
  };

  const goBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory(h => h.slice(0, -1));
    setPage(prev);
  };

  if (loading ) return null;

  if (page === 'splash') return <Splash onDone={() => setPage('auth')} />;

  const ctx = { navigate, goBack, pageData };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-bg">
      {page === 'auth'          && <AuthPage {...ctx} />}
      {page === 'profile-setup' && <ProfileSetup {...ctx} />}
      {page === 'dashboard'     && <Dashboard {...ctx} />}
      {page === 'publish-ride'  && <PublishRide {...ctx} />}
      {page === 'search-ride'   && <SearchRide {...ctx} />}
      {page === 'search-results'&& <SearchResults {...ctx} />}
      {page === 'ride-detail'   && <RideDetail {...ctx} />}
      {page === 'my-rides'      && <MyRides {...ctx} />}
      {page === 'profile'       && <ProfilePage {...ctx} />}
      {page === 'chat'          && <ChatPage {...ctx} />}
    </div>
  );
}
