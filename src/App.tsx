import { Route, Routes, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ReservationPage } from './modules/reservations/ReservationPage';
import { AdminReservationsPage } from './modules/reservations/AdminReservationsPage';

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="uppercase tracking-[0.25em] text-xs text-salon-plum/60 mb-3">
                  Welcome to Serenity Salon
                </p>
                <h1 className="text-3xl md:text-4xl font-semibold text-salon-plum mb-4">
                  Effortless beauty bookings, in just a few clicks.
                </h1>
                <p className="text-sm md:text-base text-slate-700 mb-6">
                  Reserve premium hair and beauty services with our modern
                  online booking system. Choose your service, pick a time, and
                  we&apos;ll handle the rest.
                </p>
                <div className="flex gap-3">
                  <a
                    href="/reservations"
                    className="px-5 py-2.5 rounded-full bg-salon-plum text-white text-sm font-medium shadow-md hover:-translate-y-[1px] transition"
                  >
                    Book an appointment
                  </a>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="card p-6 relative overflow-hidden">
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-salon-blush" />
                  <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-salon-gold/40" />
                  <div className="relative">
                    <h2 className="text-lg font-semibold text-salon-plum mb-3">
                      Today&apos;s featured services
                    </h2>
                    <ul className="space-y-2 text-sm text-slate-700">
                      <li className="flex justify-between">
                        <span>Signature Haircut &amp; Finish</span>
                        <span className="font-medium text-salon-plum">
                          60 min
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span>Balayage &amp; Gloss</span>
                        <span className="font-medium text-salon-plum">
                          120 min
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span>Relaxing Scalp Ritual</span>
                        <span className="font-medium text-salon-plum">
                          45 min
                        </span>
                      </li>
                    </ul>
                    <p className="mt-4 text-xs text-slate-500">
                      Book your appointment instantly - no account needed!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Layout>
        }
      />

      <Route
        path="/reservations"
        element={
          <Layout>
            <ReservationPage />
          </Layout>
        }
      />
      <Route
        path="/admin"
        element={
          <Layout>
            <AdminReservationsPage />
          </Layout>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;

