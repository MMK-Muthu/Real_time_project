import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiUser, HiEnvelope, HiLockClosed } from 'react-icons/hi2';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/app/dashboard');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow opacity-70" />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl"
      >
        <div className="mb-8 text-center">
          <h1 className="font-display text-2xl font-semibold">Create your workspace</h1>
          <p className="mt-1 text-sm text-slate-400">Unlock AI coaching, mocks, and analytics.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Full name</label>
            <div className="relative">
              <HiUser className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-white/10 bg-slate-900/50 pl-10 text-slate-100"
                placeholder="Jordan Matthews"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Email</label>
            <div className="relative">
              <HiEnvelope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <Input
                type="email"
                required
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
                minLength={8}
                className="border-white/10 bg-slate-900/50 pl-10 text-slate-100"
                placeholder="••••••••"
              />
            </div>
          </div>
          <Button type="submit" className="w-full py-3">
            Start preparation
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-300 hover:text-brand-200">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
