import { Link, NavLink } from 'react-router-dom';
import { PropsWithChildren } from 'react';

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen salon-gradient">
      <header className="border-b border-white/60 bg-white/60 backdrop-blur">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-full bg-salon-plum text-white flex items-center justify-center text-lg font-semibold">
              S
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-salon-plum tracking-wide">
                Serenity Salon
              </span>
              <span className="text-xs text-slate-600">
                Beauty • Hair • Relaxation
              </span>
            </div>
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium text-slate-700">
            <NavLink
              to="/reservations"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-full transition ${
                  isActive
                    ? 'bg-salon-plum text-white'
                    : 'hover:bg-white/70'
                }`
              }
            >
              Book Appointment
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-full transition ${
                  isActive
                    ? 'bg-salon-plum text-white'
                    : 'hover:bg-white/70'
                }`
              }
            >
              Admin Panel
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
};

