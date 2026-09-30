import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card.js';
import { Input } from '../components/ui/input.js';
import { Button } from '../components/ui/button.js';
import { Sparkles, Loader2, ArrowRight, KeyRound } from 'lucide-react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const next = searchParams.get('next') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login({ email, password });
      navigate(next, { replace: true });
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail) => {
    setEmail(demoEmail);
    setPassword('Password123!');
    setError(null);
    setLoading(true);

    try {
      await login({ email: demoEmail, password: 'Password123!' });
      navigate(next, { replace: true });
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-[#0b0f19]">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 shadow-xl shadow-indigo-500/30">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">Welcome back to ProjectMate</h1>
          <p className="text-sm text-slate-400">Intelligent skill-based team matching for builders</p>
        </div>

        <Card className="border-slate-800 bg-slate-900/90 shadow-2xl">
          <form onSubmit={handleSubmit}>
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg">Sign In</CardTitle>
              <CardDescription>Enter your email and password to access your dashboard</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {error && (
                <div className="rounded-lg border border-rose-500/30 bg-rose-950/30 p-3 text-xs text-rose-300">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <Input
                  type="password"
                  name="password"
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </CardContent>

            <CardFooter className="flex flex-col space-y-3">
              <Button type="submit" disabled={loading} className="w-full gap-2">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                Sign In
              </Button>

              <div className="text-center text-xs text-slate-400">
                Don't have an account?{' '}
                <Link to="/register" className="font-semibold text-indigo-400 hover:underline">
                  Create one here
                </Link>
              </div>
            </CardFooter>
          </form>

          {/* Quick Demo Logins */}
          <div className="border-t border-slate-800/80 p-5 bg-slate-950/40 rounded-b-xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 mb-2">
              <KeyRound className="h-3.5 w-3.5 text-indigo-400" />
              <span>Quick Demo Accounts (Password: Password123!)</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('ana.leader@example.com')}
                className="rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-left hover:border-indigo-500/50 hover:bg-indigo-950/20 transition-all text-xs"
              >
                <div className="font-semibold text-white">Ana</div>
                <div className="text-[10px] text-indigo-400">Project Leader</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('dev.designer@example.com')}
                className="rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-left hover:border-indigo-500/50 hover:bg-indigo-950/20 transition-all text-xs"
              >
                <div className="font-semibold text-white">Dev</div>
                <div className="text-[10px] text-emerald-400">UI/UX Designer</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('mira.ml@example.com')}
                className="rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-left hover:border-indigo-500/50 hover:bg-indigo-950/20 transition-all text-xs"
              >
                <div className="font-semibold text-white">Mira</div>
                <div className="text-[10px] text-purple-400">AI/ML Engineer</div>
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
