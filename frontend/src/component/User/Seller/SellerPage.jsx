import { useEffect, useState } from 'react';
import UserNavbar from '../UserNavbar';
import { api } from '../../../utils/api';
import { getStoredUser } from '../../../utils/auth';

const defaultForm = {
  make: '',
  model: '',
  year: '',
  mileage: '',
  vin: '',
  price: '',
  description: '',
  photos: '',
  location: '',
  fuelType: '',
  transmission: '',
  engineStatus: '',
  hasAccidents: false
};

const SellerPage = () => {
  const [form, setForm] = useState(defaultForm);
  const [cars, setCars] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const user = getStoredUser();

  const loadCars = async () => {
    const res = await api.get('/car/getCar', { params: { sellerId: user._id } });
    setCars(res.data.data || []);
  };

  useEffect(() => {
    loadCars();
  }, []);

  const submitCar = async (e) => {
    e.preventDefault();

    await api.post('/car/addCar', {
      make: form.make,
      model: form.model,
      year: Number(form.year),
      mileage: Number(form.mileage),
      vin: form.vin,
      price: Number(form.price),
      description: form.description,
      photos: form.photos ? form.photos.split(',').map((v) => v.trim()) : [],
      location: form.location,
      fuelType: form.fuelType,
      transmission: form.transmission,
      conditionReport: {
        engineStatus: form.engineStatus,
        hasAccidents: form.hasAccidents
      }
    });

    setForm(defaultForm);
    await loadCars();
    alert('Car added');
  };

  const updatePrice = async (id, price) => {
    await api.patch(`/car/updatePrice/${id}`, { price: Number(price) });
    await loadCars();
  };

  const filteredCars = cars.filter((car) => `${car.make} ${car.model} ${car.vin || ''}`.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className='min-h-screen bg-[linear-gradient(180deg,#ffe4ce_0%,#fff_40%)]'>
      <UserNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <div className='mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1fr_1.2fr]'>
        <section className='rounded-2xl border border-orange-100 bg-white p-5 shadow-sm'>
          <h1 className='text-3xl font-black text-slate-900'>Seller Page - Add Car</h1>
          <form onSubmit={submitCar} className='mt-4 grid gap-3'>
            <input required placeholder='Make' value={form.make} onChange={(e) => setForm({ ...form, make: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
            <input required placeholder='Model' value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
            <div className='grid grid-cols-3 gap-2'>
              <input required placeholder='Year' value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
              <input required placeholder='Mileage' value={form.mileage} onChange={(e) => setForm({ ...form, mileage: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
              <input required placeholder='Price' value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
            </div>
            <input required placeholder='VIN' value={form.vin} onChange={(e) => setForm({ ...form, vin: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
            <input placeholder='Photos URL list (comma-separated)' value={form.photos} onChange={(e) => setForm({ ...form, photos: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
            <textarea required placeholder='Description' value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
            <div className='grid grid-cols-3 gap-2'>
              <input placeholder='Location' value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
              <input placeholder='Fuel type' value={form.fuelType} onChange={(e) => setForm({ ...form, fuelType: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
              <input placeholder='Transmission' value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
            </div>
            <input placeholder='Engine status' value={form.engineStatus} onChange={(e) => setForm({ ...form, engineStatus: e.target.value })} className='rounded-lg border border-orange-200 px-3 py-2' />
            <label className='flex items-center gap-2 text-sm'>
              <input type='checkbox' checked={form.hasAccidents} onChange={(e) => setForm({ ...form, hasAccidents: e.target.checked })} />
              Has accidents
            </label>
            <button type='submit' className='rounded-lg bg-orange-600 px-4 py-2 font-bold text-white'>Add Car</button>
          </form>
        </section>

        <section className='rounded-2xl border border-orange-100 bg-white p-5 shadow-sm'>
          <h2 className='text-2xl font-black text-slate-900'>Modify Current Car Prices</h2>
          <p className='mt-1 text-sm text-slate-600'>Update only your own listings.</p>
          <div className='mt-4 space-y-3'>
            {filteredCars.map((car) => (
              <SellerCarRow key={car._id} car={car} onUpdatePrice={updatePrice} />
            ))}
            {filteredCars.length === 0 && <p className='text-slate-500'>No cars found.</p>}
          </div>
        </section>
      </div>
    </div>
  );
};

const SellerCarRow = ({ car, onUpdatePrice }) => {
  const [price, setPrice] = useState(car.price);

  return (
    <div className='rounded-xl border border-orange-100 p-4'>
      <p className='font-bold text-slate-900'>{car.make} {car.model}</p>
      <div className='mt-2 flex gap-2'>
        <input value={price} onChange={(e) => setPrice(e.target.value)} className='w-full rounded-lg border border-orange-200 px-3 py-2' />
        <button onClick={() => onUpdatePrice(car._id, price)} className='rounded-lg bg-slate-900 px-4 py-2 text-white'>Save</button>
      </div>
    </div>
  );
};

export default SellerPage;
