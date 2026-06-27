import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';
import { 
  User, Sparkles, Settings, CreditCard, Heart, Copy, Check, 
  Share2, ArrowUpRight, DollarSign, Eye, EyeOff, ShieldAlert
} from 'lucide-react';

export default function Profile() {
  const { user, updateProfile, addXp } = useApp();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [headline, setHeadline] = useState(user?.headline || 'Systems Architect');
  const [bio, setBio] = useState(user?.bio || 'Highly optimized professional seeking next growth challenge.');
  const [themeMode, setThemeMode] = useState<'Dark' | 'Light'>('Dark');

  // Affiliate Panel state
  const [copiedLink, setCopiedLink] = useState(false);
  const affiliateUrl = `https://faithlyhire.com/ref?id=${user?.id || 'usr-jane'}`;

  // Billing states
  const [subTier, setSubTier] = useState(user?.subscription_tier || 'free');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      headline,
      bio,
      subscription_tier: subTier as any
    });
    addXp(25, "Updated profile configurations");
    alert("Profile configurations saved successfully!");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(affiliateUrl);
    setCopiedLink(true);
    addXp(15, "Copied affiliate promotion link");
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleUpgradeMock = () => {
    setSubTier('premium');
    updateProfile({ subscription_tier: 'premium' });
    addXp(100, "Upgraded to Monthly Pro Tier");
    alert("Congratulations! You upgraded to FaithlyPro. Your next monthly bill supports 1 meal for a child in East Africa.");
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">User Profile</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">My Profile & Settings</h1>
        <p className="text-neutral-500 text-xs">Configure your visual theme, track referral commission rewards, or update goals.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Settings Form (55%) */}
        <form onSubmit={handleSaveSettings} className="lg:col-span-7 p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 text-left space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Settings className="w-4 h-4 text-blue-500" /> Account Configurations
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] uppercase font-semibold text-neutral-500">Display Name</label>
              <input 
                type="text" required value={name} onChange={e => setName(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-4 py-2 text-white" 
              />
            </div>
            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] uppercase font-semibold text-neutral-500">Email Address</label>
              <input 
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-4 py-2 text-white" 
              />
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <label className="text-[10px] uppercase font-semibold text-neutral-500">Headline Tagline</label>
            <input 
              type="text" value={headline} onChange={e => setHeadline(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-4 py-2 text-white" 
            />
          </div>

          <div className="space-y-1.5 text-xs">
            <label className="text-[10px] uppercase font-semibold text-neutral-500">Short Bio</label>
            <textarea 
              rows={3} value={bio} onChange={e => setBio(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-850 rounded-xl p-4 text-white resize-none" 
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] uppercase font-semibold text-neutral-500">Theme Mode</label>
              <div className="flex bg-neutral-950 border border-neutral-850 rounded-xl p-1">
                {['Dark', 'Light'].map(t => (
                  <button
                    key={t} type="button" onClick={() => setThemeMode(t as any)}
                    className={`flex-1 py-1 text-xs font-semibold rounded-lg ${themeMode === t ? 'bg-blue-600 text-white' : 'text-neutral-500'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5 text-xs">
              <label className="text-[10px] uppercase font-semibold text-neutral-500">Subscription Tier</label>
              <select 
                value={subTier} onChange={e => setSubTier(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-1.5 text-neutral-400"
              >
                <option value="premium">✨ Pro Suite (Free Forever)</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all"
          >
            Save Account Configurations
          </button>
        </form>

        {/* Right Column: Billing / Affiliates (45%) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Pro Billing Panel & Meal metrics */}
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 text-left space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-500" /> Subscription Status
            </h3>
            <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-900 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-green-400 uppercase">
                  FAITHLYPRO MEMBER (100% FREE)
                </span>
                <span className="text-[10px] font-bold text-green-400">ACTIVE</span>
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Full unlimited access to ATS parsers, STAR converters, and auto-coaching engines. Free forever!
              </p>
            </div>

            {/* Meal Count Pledge Stat */}
            <div className="p-4 rounded-2xl bg-green-950/20 border border-green-900/30 text-green-400 flex items-center gap-3">
              <Heart className="w-8 h-8 fill-green-400/20 shrink-0" />
              <div>
                <span className="text-[9px] uppercase font-bold text-green-500 block">IMPACT GENERATED</span>
                <p className="text-xs text-neutral-200">Your profile has supported <strong>3 hot meals</strong> for children in East Africa.</p>
              </div>
            </div>
          </div>

          {/* Affiliate tracking link panel */}
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 text-left space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Share2 className="w-4 h-4 text-blue-500" /> Affiliate Commission Dashboard
            </h3>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Earn a lifetime <strong className="text-white">20% recurring monthly commission</strong> on every member you invite to FaithlyHire.
            </p>

            <div className="space-y-1.5">
              <span className="text-[9px] uppercase font-semibold text-neutral-500">Your unique promotional link</span>
              <div className="flex gap-2 bg-neutral-950 border border-neutral-850 rounded-xl p-1.5 items-center">
                <span className="text-[10px] text-neutral-400 font-mono truncate flex-1 pl-1.5">{affiliateUrl}</span>
                <button 
                  onClick={handleCopyLink}
                  className="bg-blue-600 hover:bg-blue-500 text-white p-1.5 rounded-lg text-xs"
                >
                  {copiedLink ? <Check className="w-4 h-4 text-green-300" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Quick affiliate metrics */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-900">
                <span className="text-[18px] font-bold text-white">45</span>
                <p className="text-[8px] text-neutral-500 uppercase font-bold">Clicks</p>
              </div>
              <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-900">
                <span className="text-[18px] font-bold text-white">12</span>
                <p className="text-[8px] text-neutral-500 uppercase font-bold">Signups</p>
              </div>
              <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-900">
                <span className="text-[18px] font-bold text-white text-green-400">$76.00</span>
                <p className="text-[8px] text-neutral-500 uppercase font-bold">Paid Out</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
