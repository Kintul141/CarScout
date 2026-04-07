import { Link, useNavigate } from 'react-router-dom';
import { clearStoredUser, getStoredUser, getHomePathByRole } from '../../utils/auth';

const UserNavbar = ({ searchQuery = '', onSearchChange = () => {} }) => {
  const navigate = useNavigate();
  const user = getStoredUser();

  const linksByRole = {
    buyer: [
      { to: '/buyer', label: 'Car Prices' },
      { to: '/buyer/chat', label: 'Chat Panel' },
      { to: '/buyer/compare', label: 'Compare Cars' }
    ],
    seller: [
      { to: '/seller', label: 'Add Car' },
      { to: '/seller/manage', label: 'Modify Current Car' },
      { to: '/seller/chat', label: 'Chat Panel' }
    ],
    admin: [
      { to: '/admin', label: 'Dashboard' },
      { to: '/admin/users', label: 'User Track' },
      { to: '/admin/cars', label: 'Current Car' }
    ]
  };

  const roleLinks = linksByRole[user?.role] || [];

  const onLogout = () => {
    clearStoredUser();
    navigate('/');
  };

  return (
    <header className='sticky top-0 z-20 border-b border-orange-200 bg-white/90 backdrop-blur'>
      <div className='mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3'>
        <button
          type='button'
          onClick={() => navigate(getHomePathByRole(user?.role))}
          className='text-left'
        >
          <span className='text-2xl font-black tracking-tight text-orange-600'>CarScout</span>
          <span className='ml-2 rounded-full bg-slate-900 px-2 py-1 text-[10px] font-semibold uppercase text-white'>
            {user?.role || 'guest'}
          </span>
        </button>

        <nav className='flex flex-wrap items-center gap-2 text-sm font-semibold'>
          {roleLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className='rounded-full border border-orange-200 px-3 py-1.5 text-slate-700 transition hover:bg-orange-100'
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className='flex items-center gap-2'>
          {(user?.role === 'buyer' || user?.role === 'seller') && (
            <input
              type='text'
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder='Search by make/model/vin'
              className='w-52 rounded-full border border-orange-200 px-4 py-2 text-sm outline-none focus:border-orange-400'
            />
          )}
          <button
            type='button'
            onClick={onLogout}
            className='rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-slate-700'
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default UserNavbar;
