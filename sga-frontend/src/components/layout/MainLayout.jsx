import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';

export default function MainLayout() {
  const [open, setOpen] = useState(false);
  useLocation(); // cierra el menú móvil al navegar (ver Sidebar)
  return (
    <div className="d-flex">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      {open && <div className="backdrop-mobile d-lg-none" onClick={() => setOpen(false)} />}
      <div className="content flex-grow-1">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="p-3 p-md-4"><Outlet /></main>
      </div>
    </div>
  );
}
