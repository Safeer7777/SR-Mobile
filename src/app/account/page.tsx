"use client"
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const mockOrders = [
  { id: 'ORD123', date: '2024-05-01', total: 299.99, status: 'Delivered' },
  { id: 'ORD124', date: '2024-04-15', total: 159.49, status: 'Shipped' },
  { id: 'ORD125', date: '2024-03-30', total: 89.99, status: 'Cancelled' },
];

export default function MyAccountPage() {
  const { user, setUser } = useAuth();
  const [editInfo, setEditInfo] = useState({
    displayName: user?.firstName || user?.email?.split('@')[0] || '',
    email: user?.email || '',
  });
  const [address, setAddress] = useState('');
  const [avatar, setAvatar] = useState<string | null>(null);
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [activeTab, setActiveTab] = useState('info');

  if (!user) {
    return <div className="text-center mt-10 text-lg">Please sign in to view your account.</div>;
  }

  const handleInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInfoSave = () => {
    if (!editInfo.displayName.trim() || !editInfo.email.trim()) {
      alert('Display name and email are required.');
      return;
    }
    setUser({ ...user, firstName: editInfo.displayName, email: editInfo.email });
    alert('Account info updated!');
  };
  const handleAddressSave = () => {
    alert('Address updated!');
  };
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
    }
  };
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };
  const handlePasswordSave = () => {
    if (passwords.new !== passwords.confirm) {
      alert('New passwords do not match!');
      return;
    }
    alert('Password changed!');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Account</h1>
      <div className="mb-6 flex items-center gap-4">
        <label htmlFor="avatar-upload" className="cursor-pointer">
          <span className="w-16 h-16 rounded-full bg-blue-400 text-white flex items-center justify-center text-2xl font-bold object-cover overflow-hidden">
            {avatar ? (
              <img src={avatar} alt="Avatar" className="w-16 h-16 object-cover rounded-full" />
            ) : (
              (user.firstName?.charAt(0) || user.email?.charAt(0) || 'U').toUpperCase()
            )}
          </span>
          <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
        </label>
        <div>
          <span className="font-semibold">{user.firstName || user.email?.split('@')[0]}</span>
          {user.email && <span className="text-gray-500 ml-2">&bull; {user.email}</span>}
        </div>
      </div>
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex gap-8">
          <button onClick={() => setActiveTab('info')} className={`py-2 px-1 border-b-2 ${activeTab==='info' ? 'border-blue-500 text-blue-700 font-medium' : 'border-transparent hover:text-blue-700'}`}>Account info</button>
          <button onClick={() => setActiveTab('orders')} className={`py-2 px-1 border-b-2 ${activeTab==='orders' ? 'border-blue-500 text-blue-700 font-medium' : 'border-transparent hover:text-blue-700'}`}>My orders</button>
          <button onClick={() => setActiveTab('address')} className={`py-2 px-1 border-b-2 ${activeTab==='address' ? 'border-blue-500 text-blue-700 font-medium' : 'border-transparent hover:text-blue-700'}`}>Address</button>
          <button onClick={() => setActiveTab('password')} className={`py-2 px-1 border-b-2 ${activeTab==='password' ? 'border-blue-500 text-blue-700 font-medium' : 'border-transparent hover:text-blue-700'}`}>Change password</button>
        </nav>
      </div>
      {activeTab === 'info' && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Account information</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Display Name</label>
            <input
              type="text"
              name="displayName"
              value={editInfo.displayName}
              onChange={handleInfoChange}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={editInfo.email}
              onChange={handleInfoChange}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <button onClick={handleInfoSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Save</button>
        </section>
      )}
      {activeTab === 'orders' && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Order History</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-xl shadow">
              <thead>
                <tr>
                  <th className="py-3 px-4 text-left text-gray-700">Order ID</th>
                  <th className="py-3 px-4 text-left text-gray-700">Date</th>
                  <th className="py-3 px-4 text-left text-gray-700">Total</th>
                  <th className="py-3 px-4 text-left text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map(order => (
                  <tr key={order.id} className="border-t">
                    <td className="py-3 px-4">{order.id}</td>
                    <td className="py-3 px-4">{order.date}</td>
                    <td className="py-3 px-4">${order.total.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          order.status === 'Delivered'
                            ? 'bg-green-100 text-green-700'
                            : order.status === 'Shipped'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {activeTab === 'address' && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Address</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Address</label>
            <input
              type="text"
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <button onClick={handleAddressSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Save Address</button>
        </section>
      )}
      {activeTab === 'password' && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Change Password</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Current Password</label>
            <input
              type="password"
              name="current"
              value={passwords.current}
              onChange={handlePasswordChange}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">New Password</label>
            <input
              type="password"
              name="new"
              value={passwords.new}
              onChange={handlePasswordChange}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Confirm New Password</label>
            <input
              type="password"
              name="confirm"
              value={passwords.confirm}
              onChange={handlePasswordChange}
              className="w-full p-2 border rounded-lg bg-white"
            />
          </div>
          <button onClick={handlePasswordSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Change Password</button>
        </section>
      )}
    </div>
  );
}

