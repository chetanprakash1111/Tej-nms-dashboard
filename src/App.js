import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DetailView from './pages/DetailView';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { GlobalProvider, useGlobalState } from './context/GlobalState';

const Layout = () => {
  const { theme } = useGlobalState();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      backgroundColor: theme === 'light' ? '#fff' : '#222',
      color: theme === 'light' ? '#000' : '#fff'
    }}>
      <Header />
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ne/:id" element={<DetailView />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <GlobalProvider>
      <Router>
        <Layout />
      </Router>
    </GlobalProvider>
  );
}

export default App;
