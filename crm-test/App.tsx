
import React, { useState, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Visit } from './types';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import { USERS } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [visits, setVisits] = useLocalStorage<Visit[]>('visits', []);

  const handleLogin = useCallback((username: string) => {
    if (USERS.includes(username)) {
      setCurrentUser(username);
    }
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const addVisit = useCallback((newVisit: Omit<Visit, 'id' | 'timestamp'>) => {
    const visitWithId: Visit = {
      ...newVisit,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    setVisits(prevVisits => [...prevVisits, visitWithId]);
  }, [setVisits]);

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-[#333] font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-5">
        {!currentUser ? (
          <LoginScreen onLogin={handleLogin} />
        ) : (
          <Dashboard
            currentUser={currentUser}
            onLogout={handleLogout}
            visits={visits}
            onAddVisit={addVisit}
          />
        )}
      </main>
    </div>
  );
};

export default App;
