import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import UserNavbar from '../UserNavbar';

const CompareCars = () => {
  const location = useLocation();
  const sourceCars = location.state?.cars || [];
  const [idsText, setIdsText] = useState('');

  const cars = useMemo(() => {
    if (!idsText.trim()) return sourceCars.slice(0, 3);
    const wanted = idsText.split(',').map((id) => id.trim()).filter(Boolean);
    return sourceCars.filter((car) => wanted.includes(car._id));
  }, [idsText, sourceCars]);

  return (
    <div className='min-h-screen bg-[radial-gradient(circle_at_top,#ffd5b8_0,#fff_45%)]'>
      <UserNavbar />
      <div className='mx-auto max-w-6xl px-4 py-8'>
        <h1 className='text-3xl font-black text-slate-900'>Search and Compare Cars</h1>
        <p className='mt-1 text-sm text-slate-600'>Use comma-separated ids to compare selected cars from buyer page data.</p>

        <input
          value={idsText}
          onChange={(e) => setIdsText(e.target.value)}
          placeholder='Paste car ids like id1,id2,id3'
          className='mt-4 w-full rounded-lg border border-orange-200 px-3 py-2'
        />

        <div className='mt-6 overflow-x-auto rounded-xl border border-orange-100 bg-white'>
          <table className='min-w-full text-left text-sm'>
            <thead className='bg-orange-50'>
              <tr>
                <th className='px-4 py-3'>Model</th>
                <th className='px-4 py-3'>Year</th>
                <th className='px-4 py-3'>Price</th>
                <th className='px-4 py-3'>Mileage</th>
                <th className='px-4 py-3'>Fuel</th>
                <th className='px-4 py-3'>Transmission</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car._id} className='border-t border-orange-100'>
                  <td className='px-4 py-3 font-semibold'>{car.make} {car.model}</td>
                  <td className='px-4 py-3'>{car.year}</td>
                  <td className='px-4 py-3 text-orange-700'>Rs. {Number(car.price || 0).toLocaleString()}</td>
                  <td className='px-4 py-3'>{Number(car.mileage || 0).toLocaleString()} km</td>
                  <td className='px-4 py-3'>{car.fuelType || 'NA'}</td>
                  <td className='px-4 py-3'>{car.transmission || 'NA'}</td>
                </tr>
              ))}
              {cars.length === 0 && (
                <tr>
                  <td colSpan={6} className='px-4 py-8 text-center text-slate-500'>No cars selected for comparison</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompareCars;
