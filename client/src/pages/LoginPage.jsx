import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card.js';
import { Input } from '../components/ui/input.js';
import { Button } from '../components/ui/button.js';
import { Loader2, ArrowRight, KeyRound, ArrowLeft } from 'lucide-react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const next = searchParams.get('next') || '/dashboard';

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
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-[#121413] text-[#F5F3EE]">
      <div className="w-full max-w-md space-y-6 animate-editorial-rise">
        <div className="flex justify-center">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-[#A6A298] hover:text-[#F5F3EE] transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>
        </div>

        {/* Brand Header */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#B91C1C] bg-[#1A1D1B]">
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="28" height="28" rx="4" stroke="#B91C1C" strokeWidth="2" />
              <line x1="12" y1="2" x2="12" y2="30" stroke="#3D3F3D" strokeWidth="1.5" />
              <line x1="2" y1="12" x2="30" y2="12" stroke="#3D3F3D" strokeWidth="1.5" />
              <rect x="15" y="15" width="11" height="11" rx="1.5" stroke="#166534" strokeWidth="2" fill="#082313" />
              <circle cx="7" cy="7" r="2.2" fill="#DC2626" />
            </svg>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F3EE]">
            Sign in to ProjectMate
          </h1>
          <p className="text-sm text-[#A6A298] font-body">Intelligent skill-based team matching for builders</p>
        </div>

        <Card className="border-[#2A2D2B] bg-[#1A1D1B]">
          <form onSubmit={handleSubmit}>
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg sm:text-xl">Sign In</CardTitle>
              <CardDescription>Enter your email and password to access your dashboard</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {error && (
                <div className="rounded-md border border-[#DC2626] bg-[#2B0707]/50 p-3 text-xs text-[#FCA5A5]">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#CCC8BE] mb-1.5">Email</label>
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
                <label className="block text-xs font-semibold text-[#CCC8BE] mb-1.5">Password</label>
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
              <Button type="submit" variant="crimson" disabled={loading} className="w-full gap-2">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                Sign In
              </Button>

              <div className="text-center text-xs text-[#A6A298] font-body">
                Don&apos;t have an account?{' '}
                <Link to="/register" className="font-semibold text-[#F87171] hover:text-[#FCA5A5] hover:underline">
                  Create one here
                </Link>
              </div>
            </CardFooter>
          </form>

          {/* Quick Demo Logins */}
          <div className="border-t border-[#2A2D2B] p-4 sm:p-5 bg-[#141615] rounded-b-lg">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#CCC8BE] mb-2.5">
              <KeyRound className="h-3.5 w-3.5 text-[#F87171]" />
              <span>Quick Demo Accounts (Password: Password123!)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('ana.leader@example.com')}
                className="rounded-md border border-[#B91C1C] bg-[#2B0707]/30 p-2.5 text-left hover:bg-[#2B0707]/60 transition-colors text-xs"
              >
                <div className="font-heading font-bold text-[#F5F3EE]">Ana</div>
                <div className="text-[11px] text-[#FCA5A5] font-medium">Project Leader</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('dev.designer@example.com')}
                className="rounded-md border border-[#166534] bg-[#082313]/30 p-2.5 text-left hover:bg-[#082313]/60 transition-colors text-xs"
              >
                <div className="font-heading font-bold text-[#F5F3EE]">Dev</div>
                <div className="text-[11px] text-[#86EFAC] font-medium">UI/UX Designer</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('mira.ml@example.com')}
                className="rounded-md border border-[#5C5A54] bg-[#1A1D1B] p-2.5 text-left hover:border-[#A6A298] transition-colors text-xs"
              >
                <div className="font-heading font-bold text-[#F5F3EE]">Mira</div>
                <div className="text-[11px] text-[#CCC8BE] font-medium">AI/ML Engineer</div>
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
