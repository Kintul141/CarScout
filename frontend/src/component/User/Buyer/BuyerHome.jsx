import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ContactMe from '../../../pages/ContactMe';
import UserNavbar from '../UserNavbar';

const BuyerHome = () => {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  useEffect(() => {
    const getCars = async () => {
      try {
        const res = await axios.get('http://localhost:3000/car/getCar');
        const payload = res?.data?.data ?? res?.data;

        if (Array.isArray(payload) && payload.length > 0) {
          setCars(payload);
        } else if (payload && typeof payload === 'object') {
          setCars([payload]);
        } else {
          setCars([]);
          setError('No car data found.');
        }
      } catch (error) {
        setCars([]);
        setError('Failed to load car data.');
      } finally {
        setLoading(false);
      }
    };

    getCars();
  }, []);

  return (
    <div className="min-h-screen bg-orange-50">
      <UserNavbar />
      <div className="px-6 py-10 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-slate-900">
          <span className="text-orange-600">CarScout</span> Home
        </h1>
        

        <div className="mt-8 rounded-2xl border border-orange-100 bg-white p-5 shadow-lg md:p-6">
          {loading ? (
            <p className="text-slate-600">Loading car data...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cars.map((carItem) => {
                const carName = `${carItem.make} ${carItem.model}`;
                const carPrice = carItem?.price ? `$${carItem.price.toLocaleString()}` : '$0';
                const carImage =
                  carItem?.photos?.[0] ||
                  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80&auto=format&fit=crop';

                return (
                  <div key={carItem._id || carItem.vin || `${carItem.make}-${carItem.model}-${carItem.year}`} className="overflow-hidden rounded-xl border border-orange-100 bg-white shadow-md">
                    <div className="bg-slate-100">
                      <img src={carImage} alt={carName} className="h-56 w-full object-cover" />
                    </div>

                    <div className="p-4">
                      <h2 className="text-xl font-semibold text-slate-900">{carName}</h2>
                      <p className="mt-2 text-xl font-bold text-orange-600">{carPrice}</p>

                      <button
                        onClick={() => navigate('/cardetails')}
                        className="mt-4 w-full rounded-lg bg-orange-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-orange-700"
                      >
                        Show Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      </div>
      <ContactMe></ContactMe>
    </div>
  );
};

export default BuyerHome
