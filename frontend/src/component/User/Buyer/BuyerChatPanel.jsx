import { useEffect, useState } from 'react';
import UserNavbar from '../UserNavbar';
import { api } from '../../../utils/api';

const BuyerChatPanel = () => {
  const [messages, setMessages] = useState([]);
  const [withUserId, setWithUserId] = useState('');

  const fetchChats = async () => {
    const res = await api.get('/chat/my', { params: withUserId ? { withUserId } : {} });
    setMessages(res.data.data || []);
  };

  useEffect(() => {
    fetchChats();
  }, []);

  return (
    <div className='min-h-screen bg-[linear-gradient(180deg,#fff3e8_0%,#ffffff_45%)]'>
      <UserNavbar />
      <div className='mx-auto max-w-5xl px-4 py-8'>
        <h1 className='text-3xl font-black text-slate-900'>Buyer Chat Panel</h1>
        <p className='mt-1 text-sm text-slate-600'>Track all conversations with dealers.</p>

        <div className='mt-5 flex gap-2'>
          <input
            value={withUserId}
            onChange={(e) => setWithUserId(e.target.value)}
            placeholder='Filter by seller user id (optional)'
            className='w-full rounded-lg border border-orange-200 px-3 py-2'
          />
          <button onClick={fetchChats} className='rounded-lg bg-orange-600 px-4 py-2 font-semibold text-white'>
            Refresh
          </button>
        </div>

        <div className='mt-6 space-y-3'>
          {messages.length === 0 && <p className='text-slate-600'>No chats found yet.</p>}
          {messages.map((chat) => (
            <div key={chat._id} className='rounded-xl border border-orange-100 bg-white p-4 shadow-sm'>
              <p className='text-sm text-slate-500'>
                {chat.fromUserId?.fullname} to {chat.toUserId?.fullname}
              </p>
              <p className='mt-2 font-medium text-slate-900'>{chat.message}</p>
              {chat.carId && (
                <p className='mt-1 text-xs text-orange-700'>
                  Car: {chat.carId.make} {chat.carId.model}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuyerChatPanel;
