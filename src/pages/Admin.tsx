import React from 'react';
import { useApp } from '../store/AppContext';
import { Shield, MessageSquare, CreditCard, Users, ArrowLeft } from 'lucide-react';

export default function Admin() {
  const { contactSubmissions, user } = useApp();

  // Mock static users list for visualization
  const mockUsersList = [
    { name: 'Elena Rostova', email: 'elena.rost@example.com', tier: 'premium', signupDate: '06/24/2026' },
    { name: 'Marcus Vance', email: 'marcus.vance@example.com', tier: 'premium', signupDate: '06/25/2026' },
    { name: 'Jane Doe', email: user?.email || 'jane@example.com', tier: 'admin', signupDate: '06/26/2026' },
  ];

  // Mock transactions list
  const mockTransactions = [
    { id: 'txn-092', user: 'Elena Rostova', amount: '$19.00', status: 'Success', mealFunded: '1 meal funded 💚' },
    { id: 'txn-081', user: 'Marcus Vance', amount: '$19.00', status: 'Success', mealFunded: '1 meal funded 💚' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 text-left">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Administrative Control</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display flex items-center gap-2">
          <Shield className="text-purple-500 w-8 h-8" /> System Admin Console
        </h1>
        <p className="text-neutral-500 text-xs">Overview of registered accounts, Stripe billing receipts, and received contact feedback forms.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 space-y-1">
          <span className="text-[10px] font-bold text-neutral-500 uppercase">Total Subscribers</span>
          <p className="text-2xl font-bold text-white">127</p>
        </div>
        <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 space-y-1">
          <span className="text-[10px] font-bold text-neutral-500 uppercase font-semibold">Meals Donated This Month</span>
          <p className="text-2xl font-bold text-green-400">127 Meals 💚</p>
        </div>
        <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 space-y-1">
          <span className="text-[10px] font-bold text-neutral-500 uppercase">Received Inquiries</span>
          <p className="text-2xl font-bold text-purple-400">{contactSubmissions.length}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Contact submissions directory */}
        <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-purple-400" /> Contact Inquiries
          </h3>
          {contactSubmissions.length === 0 ? (
            <p className="text-xs text-neutral-500 py-12 text-center">No contact inquiries received yet.</p>
          ) : (
            <div className="space-y-3">
              {contactSubmissions.map((sub) => (
                <div key={sub.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-900 space-y-2">
                  <div className="flex justify-between text-[10px]">
                    <span className="font-bold text-neutral-300">{sub.firstName} {sub.lastName} • {sub.email}</span>
                    <span className="text-purple-400 font-semibold">{sub.topic}</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed italic">
                    "{sub.message}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Transactions directory */}
        <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-purple-400" /> Stripe Subscription Transactions
          </h3>
          <div className="space-y-3">
            {mockTransactions.map((txn) => (
              <div key={txn.id} className="p-3 bg-neutral-950 border border-neutral-900 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-bold text-white">{txn.user}</h4>
                  <span className="text-[9px] text-green-400 font-bold">{txn.mealFunded}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-white">{txn.amount}</span>
                  <p className="text-[9px] text-neutral-500 font-bold">TXN ID: {txn.id}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Users Accounts List */}
      <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          <Users className="w-4 h-4 text-purple-400" /> Registered Accounts Directory
        </h3>
        <div className="space-y-2">
          {mockUsersList.map((usr) => (
            <div key={usr.email} className="p-3 rounded-xl bg-neutral-950 border border-neutral-900 flex justify-between items-center text-xs">
              <div>
                <h4 className="font-bold text-white">{usr.name}</h4>
                <p className="text-[10px] text-neutral-500">{usr.email}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-purple-400 px-2 py-0.5 rounded bg-purple-950/20 border border-purple-900/30">
                  {usr.tier}
                </span>
                <p className="text-[9px] text-neutral-500 pt-1">Registered: {usr.signupDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
