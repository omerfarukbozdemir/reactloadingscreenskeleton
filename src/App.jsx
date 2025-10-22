import React from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import './App.css';
import Topbar from './components/Topbar/Topbar';
import Feed from './components/Feed/Feed';


function App() {
  return (
    <div className="container">
      <Sidebar />
      <div className="home">
        <Topbar />
        <Feed />
      </div>
    </div>
  );
}

export default App;
