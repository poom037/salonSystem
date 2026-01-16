import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

type ReservationStatus = 'pending' | 'approved' | 'rejected';

interface AdminReservation {
  id: string;
  service: string;
  date: string;
  time: string;
  status: ReservationStatus;
  created_at: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
}

export const AdminReservationsPage = () => {
  const [reservations, setReservations] = useState<AdminReservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchReservations = async () => {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase
      .from('reservations')
      .select('id, service, date, time, status, created_at, customer_name, customer_email, customer_phone')
      .order('date', { ascending: true })
      .order('time', { ascending: true });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setReservations(data as AdminReservation[]);
    setLoading(false);
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleUpdateStatus = async (
    id: string,
    newStatus: ReservationStatus
  ) => {
    setUpdatingId(id);
    const { error } = await supabase
      .from('reservations')
      .update({ status: newStatus })
      .eq('id', id);

    setUpdatingId(null);

    if (error) {
      setError(error.message);
      return;
    }

    fetchReservations();
  };

  const statusBadge = (status: ReservationStatus) => {
    const base =
      'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold';
    if (status === 'approved')
      return `${base} bg-emerald-50 text-emerald-700 border border-emerald-200`;
    if (status === 'rejected')
      return `${base} bg-red-50 text-red-700 border border-red-200`;
    return `${base} bg-amber-50 text-amber-700 border border-amber-200`;
  };

  return (
    <div className="card px-6 py-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-xl font-semibold text-salon-plum">
            Admin – All reservations
          </h1>
          <p className="text-xs text-slate-600">
            Review, approve, or reject upcoming bookings.
          </p>
        </div>
      </div>

      {error && (
        <p className="mb-3 text-xs text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-xs text-slate-500">Loading reservations...</p>
      ) : reservations.length === 0 ? (
        <p className="text-xs text-slate-500">
          There are no reservations yet.
        </p>
      ) : (
        <div className="mt-2 max-h-[480px] overflow-y-auto pr-1 space-y-2 text-sm">
          {reservations.map((r) => (
            <div
              key={r.id}
              className="border border-slate-200/80 rounded-lg px-3 py-2.5 bg-white/70 grid grid-cols-[1.7fr,1.2fr,auto] gap-3 items-center"
            >
              <div>
                <p className="text-xs font-semibold text-salon-plum">
                  {r.service}
                </p>
                <p className="text-[11px] text-slate-600">
                  {r.date} at {r.time}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {r.customer_name} • {r.customer_email} • {r.customer_phone}
                </p>
              </div>
              <div className="text-right md:text-left">
                <span className={statusBadge(r.status)}>{r.status}</span>
                <p className="text-[10px] text-slate-400 mt-1">
                  Created{' '}
                  {new Date(r.created_at).toLocaleString(undefined, {
                    dateStyle: 'short',
                    timeStyle: 'short'
                  })}
                </p>
              </div>
              <div className="flex flex-col gap-1 justify-center items-end">
                <button
                  disabled={r.status === 'approved' || updatingId === r.id}
                  onClick={() => handleUpdateStatus(r.id, 'approved')}
                  className="px-3 py-1 rounded-full text-[11px] font-medium bg-emerald-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Approve
                </button>
                <button
                  disabled={r.status === 'rejected' || updatingId === r.id}
                  onClick={() => handleUpdateStatus(r.id, 'rejected')}
                  className="px-3 py-1 rounded-full text-[11px] font-medium bg-red-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

