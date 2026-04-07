import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import UserNavbar from '../UserNavbar';
import { api } from '../../../utils/api';

const CarDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const [car, setCar] = useState(location.state?.car || null);
  const [loading, setLoading] = useState(!location.state?.car);
  const [msg, setMsg] = useState('Hi, I am interested in this car. Is it still available?');

  useEffect(() => {
    if (car) return;

    const fetchCar = async () => {
      try {
        const res = await api.get(`/car/${id}`);
        setCar(res.data.data);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id, car]);

  const sendContactMessage = async () => {
    if (!car?.sellerId?._id) {
      alert('Seller info unavailable for this car');
      return;
    }

    await api.post('/chat/send', {
      toUserId: car.sellerId._id,
      carId: car._id,
      message: msg
    });
    alert('Message sent to dealer');
  };

  const createPayment = async () => {
    const res = await api.post('/payment/create-order', {
      amount: car.price,
      currency: 'INR',
      carId: car._id
    });

    const order = res.data.data;
    if (order.mock) {
      alert(`Mock payment order created: ${order.id}`);
      return;
    }

    if (!window.Razorpay) {
      alert('Razorpay SDK not loaded. Please add internet access and retry.');
      return;
    }

    const user = JSON.parse(localStorage.getItem('carscout_user') || 'null');
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'CarScout',
      description: `${car.make} ${car.model}`,
      order_id: order.id,
      prefill: {
        name: user?.fullname || '',
        email: user?.email || ''
      },
      handler: async (response) => {
        await api.post('/payment/verify', response);
        alert('Payment completed and verified');
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-orange-50'>
        <UserNavbar />
        <p className='mx-auto max-w-6xl px-4 py-10 text-slate-700'>Loading car details...</p>
      </div>
    );
  }

  if (!car) {
    return (
      <div className='min-h-screen bg-orange-50'>
        <UserNavbar />
        <div className='mx-auto max-w-6xl px-4 py-10'>
          <p className='text-slate-700'>Car not found.</p>
          <Link to='/buyer' className='text-orange-600 underline'>Back to Buyer Page</Link>
        </div>
      </div>
    );
  }

  const image = car.photos?.[0] || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80&auto=format&fit=crop';

  return (
    <div className='min-h-screen bg-[linear-gradient(170deg,#fff8f0_0%,#ffffff_40%)]'>
      <UserNavbar />
      <div className='mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[1.3fr_1fr]'>
        <section className='overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-md'>
          <img src={image} alt={`${car.make} ${car.model}`} className='h-80 w-full object-cover' />
          <div className='p-6'>
            <h1 className='text-3xl font-black text-slate-900'>{car.make} {car.model}</h1>
            <p className='mt-2 text-3xl font-black text-orange-600'>Rs. {Number(car.price || 0).toLocaleString()}</p>
            <p className='mt-4 text-slate-700'>{car.description}</p>

            <div className='mt-6 grid gap-3 sm:grid-cols-2'>
              <div className='rounded-xl bg-orange-50 p-3'>Year: <strong>{car.year}</strong></div>
              <div className='rounded-xl bg-orange-50 p-3'>Mileage: <strong>{Number(car.mileage || 0).toLocaleString()} km</strong></div>
              <div className='rounded-xl bg-orange-50 p-3'>Fuel: <strong>{car.fuelType || 'NA'}</strong></div>
              <div className='rounded-xl bg-orange-50 p-3'>Transmission: <strong>{car.transmission || 'NA'}</strong></div>
            </div>
          </div>
        </section>

        <aside className='space-y-4'>
          <div className='rounded-2xl border border-orange-100 bg-white p-5 shadow-sm'>
            <h2 className='text-xl font-bold text-slate-900'>Contact Dealer</h2>
            <p className='mt-2 text-sm text-slate-600'>
              {car.sellerId?.fullname || 'Seller'} • {car.sellerId?.email || 'N/A'}
            </p>
            <textarea
              rows={4}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              className='mt-3 w-full rounded-lg border border-orange-200 p-3 text-sm'
            />
            <button onClick={sendContactMessage} className='mt-3 w-full rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white'>
              Send Message
            </button>
            <Link to='/buyer/chat' className='mt-3 block text-sm font-semibold text-orange-600 underline'>
              Open Chat Panel
            </Link>
          </div>

          <div className='rounded-2xl border border-orange-100 bg-white p-5 shadow-sm'>
            <h2 className='text-xl font-bold text-slate-900'>Payment (Razorpay)</h2>
            <p className='mt-2 text-sm text-slate-600'>Book this car by creating a Razorpay order.</p>
            <button onClick={createPayment} className='mt-4 w-full rounded-lg bg-orange-600 px-4 py-2 font-bold text-white'>
              Pay / Book Now
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CarDetail;
