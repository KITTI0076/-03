import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App';
import FileList from './FileList';
import FileView from './FileView';
import User from './User';
import UserDetail from './UserDetail';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/files" element={<FileList />} />
      <Route path="/files/:filename" element={<FileView />} />
      <Route path="/user" element={<User />} />
      <Route path="/user/:fileName" element={<UserDetail />} />
    </Routes>
  </BrowserRouter>
);
