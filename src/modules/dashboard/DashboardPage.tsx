import { useAuth } from '../auth/AuthContext';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
  const { user, profile } = useAuth();

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <section className="md:col-span-2 card px-6 py-5">
        <p className="text-xs uppercase tracking-[0.25em] text-salon-plum/60 mb-2">
          Overview
        </p>
        <h1 className="text-xl font-semibold text-salon-plum mb-3">
          Hello, {profile?.full_name || user?.email}
        </h1>
        <p className="text-sm text-slate-700 mb-4">
          From here you can create new reservations, check your upcoming
          appointments, and view your booking history.
        </p>
        <div className="flex gap-3">
          <Link
            to="/reservations"
            className="px-4 py-2 rounded-full bg-salon-plum text-white text-sm font-medium shadow-sm hover:-translate-y-[1px] transition"
          >
            Book a new appointment
          </Link>
          {profile?.role === 'admin' && (
            <Link
              to="/admin"
              className="px-4 py-2 rounded-full bg-white/80 border border-salon-plum/20 text-salon-plum text-sm font-medium hover:bg-white transition"
            >
              Go to admin panel
            </Link>
          )}
        </div>
      </section>

      <section className="card px-5 py-4 space-y-3 text-sm text-slate-700">
        <div>
          <p className="text-xs font-semibold text-salon-plum mb-1">
            Your role
          </p>
          <p className="capitalize">
            {profile?.role || 'customer'}{' '}
            {profile?.role === 'admin' && (
              <span className="ml-1 inline-flex items-center px-2 py-0.5 rounded-full bg-salon-plum/10 text-[10px] font-semibold text-salon-plum border border-salon-plum/30">
                Admin
              </span>
            )}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold text-salon-plum mb-1">
            Signed in as
          </p>
          <p className="break-all text-xs">{user?.email}</p>
        </div>
        <div className="border-t border-slate-200/60 pt-3 text-xs text-slate-500">
          Tip: You can update roles (e.g. admin) directly in Supabase for
          trusted staff accounts.
        </div>
      </section>
    </div>
  );
};

