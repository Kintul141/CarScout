import { useEffect, useState } from 'react';
import UserNavbar from '../User/UserNavbar';
import { api } from '../../utils/api';

const AdminPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [users, setUsers] = useState([]);
  const [cars, setCars] = useState([]);

  const loadAll = async () => {
    const [dashRes, sessionRes, userRes, carRes] = await Promise.all([
      api.get('/user/admin/dashboard'),
      api.get('/user/sessions'),
      api.get('/user/alluser'),
      api.get('/car/getCar')
    ]);

    setDashboard(dashRes.data.data);
    setSessions(sessionRes.data.data || []);
    setUsers(userRes.data.data || []);
    setCars(carRes.data.data || []);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const revokeSession = async (sessionId) => {
    await api.delete(`/user/sessions/${sessionId}`);
    await loadAll();
  };

  const deleteCar = async (id) => {
    await api.delete(`/car/deleteCar/${id}`);
    await loadAll();
  };

  return (
    <div className='min-h-screen bg-[linear-gradient(180deg,#ffe2d2_0%,#fff_35%)]'>
      <UserNavbar />
      <div className='mx-auto max-w-7xl px-4 py-8'>
        <h1 className='text-4xl font-black text-slate-900'>Admin Dashboard</h1>

        <div className='mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          <StatCard title='Total Users' value={dashboard?.summary?.totalUsers || 0} />
          <StatCard title='Total Cars' value={dashboard?.summary?.totalCars || 0} />
          <StatCard title='Active Sessions' value={dashboard?.summary?.activeSessions || 0} />
          <StatCard title='Buyers' value={dashboard?.summary?.totalBuyers || 0} />
          <StatCard title='Sellers' value={dashboard?.summary?.totalSellers || 0} />
          <StatCard title='Messages' value={dashboard?.summary?.chatCount || 0} />
        </div>

        <section className='mt-8 rounded-2xl border border-orange-100 bg-white p-5'>
          <h2 className='text-2xl font-black text-slate-900'>User Track</h2>
          <div className='mt-3 overflow-x-auto'>
            <table className='min-w-full text-left text-sm'>
              <thead className='bg-orange-50'>
                <tr><th className='px-3 py-2'>Name</th><th className='px-3 py-2'>Email</th><th className='px-3 py-2'>Role</th></tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className='border-t border-orange-100'>
                    <td className='px-3 py-2'>{user.fullname}</td>
                    <td className='px-3 py-2'>{user.email}</td>
                    <td className='px-3 py-2 uppercase'>{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className='mt-8 rounded-2xl border border-orange-100 bg-white p-5'>
          <h2 className='text-2xl font-black text-slate-900'>Buyer/Seller Sessions</h2>
          <div className='mt-3 space-y-2'>
            {sessions.map((session) => (
              <div key={session._id} className='flex flex-wrap items-center justify-between gap-2 rounded-lg border border-orange-100 p-3'>
                <p className='text-sm'>
                  {session.userId?.fullname} ({session.role}) - {session.userId?.email}
                </p>
                <button onClick={() => revokeSession(session._id)} className='rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white'>
                  Delete Session
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className='mt-8 rounded-2xl border border-orange-100 bg-white p-5'>
          <h2 className='text-2xl font-black text-slate-900'>Current Car</h2>
          <div className='mt-3 space-y-2'>
            {cars.map((car) => (
              <div key={car._id} className='flex flex-wrap items-center justify-between gap-2 rounded-lg border border-orange-100 p-3'>
                <p className='text-sm'>{car.make} {car.model} - Rs. {Number(car.price || 0).toLocaleString()}</p>
                <button onClick={() => deleteCar(car._id)} className='rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white'>
                  Delete Car
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className='rounded-2xl border border-orange-100 bg-white p-4 shadow-sm'>
    <p className='text-xs uppercase text-slate-500'>{title}</p>
    <p className='mt-1 text-3xl font-black text-orange-600'>{value}</p>
  </div>
);

export default AdminPage;
