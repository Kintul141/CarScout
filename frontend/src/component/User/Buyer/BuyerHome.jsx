import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from '../UserNavbar';
import { api } from '../../../utils/api';

const BuyerHome = () => {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCars = async () => {
      try {
        const res = await api.get('/car/getCar');
        setCars(res.data.data || []);
      } finally {
        setLoading(false);
      }
    };

    loadCars();
  }, []);

  const filteredCars = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return cars;
    return cars.filter((car) => {
      const merged = `${car.make} ${car.model} ${car.vin || ''} ${car.location || ''}`.toLowerCase();
      return merged.includes(query);
    });
  }, [cars, searchQuery]);

  const toggleCompare = (carId) => {
    setSelected((prev) => {
      if (prev.includes(carId)) return prev.filter((id) => id !== carId);
      if (prev.length >= 3) return prev;
      return [...prev, carId];
    });
  };

  return (
    <div className='min-h-screen bg-[radial-gradient(circle_at_30%_10%,#ffd3b3_0,#fff_40%)]'>
      <UserNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <div className='mx-auto max-w-7xl px-4 py-8'>
        <div className='flex flex-wrap items-end justify-between gap-3'>
          <div>
            <h1 className='text-4xl font-black tracking-tight text-slate-900'>Buyer Page</h1>
            <p className='mt-1 text-sm text-slate-600'>View car details, contact dealer, pay, chat, and compare.</p>
          </div>
          <button
            type='button'
            onClick={() => navigate('/buyer/compare', { state: { cars: filteredCars, selected } })}
            className='rounded-full bg-slate-900 px-5 py-2 text-sm font-bold text-white'
          >
            Compare Selected ({selected.length}/3)
          </button>
        </div>

        {loading ? (
          <p className='mt-6 text-slate-600'>Loading cars...</p>
        ) : (
          <div className='mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
            {filteredCars.map((car) => {
              const image = car.photos?.[0] || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&q=80&auto=format&fit=crop';
              const isSelected = selected.includes(car._id);
              return (
                <article key={car._id} className='overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-md'>
                  <img src={image} alt={`${car.make} ${car.model}`} className='h-52 w-full object-cover' />
                  <div className='p-4'>
                    <h2 className='text-xl font-bold text-slate-900'>{car.make} {car.model}</h2>
                    <p className='mt-1 text-sm text-slate-600'>{car.year} • {Number(car.mileage || 0).toLocaleString()} km</p>
                    <p className='mt-2 text-2xl font-black text-orange-600'>Rs. {Number(car.price || 0).toLocaleString()}</p>
                    <div className='mt-4 flex gap-2'>
                      <button
                        type='button'
                        onClick={() => navigate(`/buyer/cardetail/${car._id}`, { state: { car } })}
                        className='flex-1 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white'
                      >
                        View Car Details
                      </button>
                      <button
                        type='button'
                        onClick={() => toggleCompare(car._id)}
                        className={`rounded-lg px-3 py-2 text-sm font-semibold ${isSelected ? 'bg-slate-900 text-white' : 'border border-slate-300 text-slate-700'}`}
                      >
                        {isSelected ? 'Selected' : 'Compare'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyerHome;
