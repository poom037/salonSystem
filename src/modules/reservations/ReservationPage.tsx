import { FormEvent, useMemo, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

type ReservationStatus = 'pending' | 'approved' | 'rejected';

const SERVICES = [
  'Signature Haircut',
  'Color & Highlights',
  'Balayage',
  'Blowout & Styling',
  'Scalp Treatment',
  'Manicure & Pedicure'
];

export const ReservationPage = () => {
  const [service, setService] = useState(SERVICES[0]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const minDate = useMemo(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    // Validate required fields
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim()) {
      setLoading(false);
      setError('Please fill in all customer information.');
      return;
    }

    // Client-side duplicate check
    const { data: existing, error: existingError } = await supabase
      .from('reservations')
      .select('id')
      .eq('date', date)
      .eq('time', time)
      .maybeSingle();

    if (existingError && existingError.code !== 'PGRST116') {
      setLoading(false);
      setError('Unable to check existing reservations. Please try again.');
      return;
    }

    if (existing) {
      setLoading(false);
      setError(
        'This time slot is already booked. Please choose a different time.'
      );
      return;
    }

    const { error: insertError } = await supabase.from('reservations').insert({
      customer_name: customerName.trim(),
      customer_email: customerEmail.trim().toLowerCase(),
      customer_phone: customerPhone.trim(),
      service,
      date,
      time,
      status: 'pending'
    });

    setLoading(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setSuccess('Reservation created! We will confirm your appointment shortly.');
    setDate('');
    setTime('');
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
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
    <div className="max-w-2xl mx-auto">
      <section className="card px-6 py-5">
        <h1 className="text-xl font-semibold text-salon-plum mb-1">
          Book a new appointment
        </h1>
        <p className="text-sm text-slate-700 mb-5">
          Fill in your details, choose your service, date, and preferred time. We&apos;ll review your
          request and confirm availability.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                className="w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Email *
              </label>
              <input
                type="email"
                required
                className="w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Phone *
              </label>
              <input
                type="tel"
                required
                className="w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+1234567890"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Service
            </label>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {SERVICES.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Date
              </label>
              <input
                type="date"
                required
                min={minDate}
                className="w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Time
              </label>
              <input
                type="time"
                required
                className="w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
              {error}
            </p>
          )}
          {success && (
            <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-md px-3 py-2">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-salon-plum text-white py-2.5 text-sm font-medium shadow-sm hover:shadow-md hover:-translate-y-[1px] transition disabled:opacity-60"
          >
            {loading ? 'Creating reservation...' : 'Confirm reservation'}
          </button>
        </form>
      </section>
    </div>
  );
};

