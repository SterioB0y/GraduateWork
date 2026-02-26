import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainPage from './pages/MainPage';
import DriverPage from './pages/DriverPage';
import LoaderPage from './pages/LoaderPage';
import LogisticPage from './pages/LogisticPage';
import ManagerPage from './pages/ManagerPage';
import SysadminPage from './pages/SysadminPage';
import AdminPage from './pages/AdminPage';
import ClientPage from './pages/ClientPage';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path='/' element={<MainPage />} />
          <Route path='/dr/:id' element={<DriverPage />} />
          <Route path='/load/:id' element={<LoaderPage />} />
          <Route path='/log/:id' element={<LogisticPage />} />
          <Route path='/man/:id' element={<ManagerPage />} />
          <Route path='/sys/:id' element={<SysadminPage />} />
          <Route path='/admin/:id' element={<AdminPage />} />
          <Route path='/cl/:id' element={<ClientPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
