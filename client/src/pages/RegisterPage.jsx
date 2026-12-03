import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card.js';
import { Input } from '../components/ui/input.js';
import { Button } from '../components/ui/button.js';
import { Loader2, UserPlus, ArrowLeft } from 'lucide-react';

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await register({ name, email, password });
      navigate('/profile');
    } catch (err) {
      setError(
        err.response?.data?.error?.message ||
          err.response?.data?.error?.details?.[0]?.message ||
          'Registration failed',
      );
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
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#166534] bg-[#1A1D1B]">
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="28" height="28" rx="4" stroke="#B91C1C" strokeWidth="2" />
              <line x1="12" y1="2" x2="12" y2="30" stroke="#3D3F3D" strokeWidth="1.5" />
              <line x1="2" y1="12" x2="30" y2="12" stroke="#3D3F3D" strokeWidth="1.5" />
              <rect x="15" y="15" width="11" height="11" rx="1.5" stroke="#166534" strokeWidth="2" fill="#082313" />
              <circle cx="7" cy="7" r="2.2" fill="#DC2626" />
            </svg>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F3EE]">
            Join ProjectMate
          </h1>
          <p className="text-sm text-[#A6A298] font-body">Discover complementary teammates with smart matching</p>
        </div>

        <Card className="border-[#2A2D2B] bg-[#1A1D1B]">
          <form onSubmit={handleSubmit}>
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg sm:text-xl">Create Account</CardTitle>
              <CardDescription>Enter your details to create your builder profile</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {error && (
                <div className="rounded-md border border-[#DC2626] bg-[#2B0707]/50 p-3 text-xs text-[#FCA5A5]">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#CCC8BE] mb-1.5">Full Name</label>
                <Input
                  type="text"
                  name="name"
                  placeholder="e.g. Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#CCC8BE] mb-1.5">Email Address</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="alex@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#CCC8BE] mb-1.5">
                  Password (min 10 characters)
                </label>
                <Input
                  type="password"
                  name="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={10}
                  required
                />
              </div>
            </CardContent>

            <CardFooter className="flex flex-col space-y-3">
              <Button type="submit" variant="crimson" disabled={loading} className="w-full gap-2">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
                Sign Up &amp; Complete Profile
              </Button>

              <div className="text-center text-xs text-[#A6A298] font-body">
                Already registered?{' '}
                <Link to="/login" className="font-semibold text-[#F87171] hover:text-[#FCA5A5] hover:underline">
                  Log in
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
