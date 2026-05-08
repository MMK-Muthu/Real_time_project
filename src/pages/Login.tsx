import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiLockClosed, HiEnvelope } from 'react-icons/hi2';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/app/dashboard');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow opacity-80" />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/40 backdrop-blur-2xl"
      >
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-lg font-bold text-white shadow-lg">
            P
          </div>
          <h1 className="font-display text-2xl font-semibold">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-400">Sign in to continue your prep streak.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Work email</label>
            <div className="relative">
              <HiEnvelope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-white/10 bg-slate-900/50 pl-10 text-slate-100"
                placeholder="you@company.com"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Password</label>
            <div className="relative">
              <HiLockClosed className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <Input
                type="password"
                required
                className="border-white/10 bg-slate-900/50 pl-10 text-slate-100"
                placeholder="••••••••"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-400">
            <input type="checkbox" defaultChecked className="rounded border-slate-600" />
            Remember this device
          </label>
          <Button type="submit" className="w-full py-3">
            Continue
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          No account?{' '}
          <Link to="/register" className="font-semibold text-brand-300 hover:text-brand-200">
            Create one
          </Link>
        </p>
        <p className="mt-4 text-center text-xs text-slate-600">
          Demo: submit form to enter the dashboard.
        </p>
      </motion.div>
    </div>
  );
}
