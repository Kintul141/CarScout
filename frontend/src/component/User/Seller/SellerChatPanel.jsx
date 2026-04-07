import { useEffect, useState } from 'react';
import UserNavbar from '../UserNavbar';
import { api } from '../../../utils/api';

const SellerChatPanel = () => {
  const [messages, setMessages] = useState([]);
  const [replyTo, setReplyTo] = useState('');
  const [message, setMessage] = useState('Thanks for your interest. This car is available.');

  const loadMessages = async () => {
    const res = await api.get('/chat/my');
    setMessages(res.data.data || []);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const sendReply = async () => {
    if (!replyTo) return;
    await api.post('/chat/send', { toUserId: replyTo, message });
    setMessage('');
    await loadMessages();
  };

  return (
    <div className='min-h-screen bg-orange-50'>
      <UserNavbar />
      <div className='mx-auto max-w-5xl px-4 py-8'>
        <h1 className='text-3xl font-black text-slate-900'>Seller Chat Panel</h1>
        <div className='mt-5 rounded-xl border border-orange-100 bg-white p-4'>
          <input value={replyTo} onChange={(e) => setReplyTo(e.target.value)} placeholder='Buyer user id' className='w-full rounded-lg border border-orange-200 px-3 py-2' />
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} className='mt-2 w-full rounded-lg border border-orange-200 p-3' rows={3} />
          <button onClick={sendReply} className='mt-2 rounded-lg bg-orange-600 px-4 py-2 font-semibold text-white'>Send Reply</button>
        </div>

        <div className='mt-6 space-y-3'>
          {messages.map((chat) => (
            <div key={chat._id} className='rounded-xl border border-orange-100 bg-white p-4'>
              <p className='text-sm text-slate-500'>{chat.fromUserId?.fullname} to {chat.toUserId?.fullname}</p>
              <p className='font-medium text-slate-900'>{chat.message}</p>
            </div>
          ))}
          {messages.length === 0 && <p className='text-slate-500'>No messages yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default SellerChatPanel;
