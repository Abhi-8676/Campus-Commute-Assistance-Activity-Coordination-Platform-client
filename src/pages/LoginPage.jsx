import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const LoginPage = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const cardRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (authService.getCurrentUser()) {
      navigate('/dashboard');
    }
  }, [navigate]);

  // 3D Card Tilt Effect
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = card.getBoundingClientRect();
      const x = (clientX - left - width / 2) / (width / 2);
      const y = (clientY - top - height / 2) / (height / 2);
      card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.05)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authService.login({ name });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      // Keep loading state a bit longer for visual feedback on fast networks
      setTimeout(() => setLoading(false), 500);
    }
  };

  return (
    <>
      <style>{`
        @keyframes mesh-gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .mesh-gradient-bg {
          background: linear-gradient(45deg, #4c1d95, #be185d, #4f46e5, #db2777);
          background-size: 400% 400%;
          animation: mesh-gradient 15s ease infinite;
        }
        @keyframes float-orb {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(40px);
          animation: float-orb 10s ease-in-out infinite;
        }
        @keyframes rise-particle {
          to { transform: translateY(-100vh); opacity: 0; }
        }
        .particle {
          position: absolute;
          bottom: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          animation: rise-particle 10s infinite linear;
        }
        .holographic-border::before {
          content: '';
          position: absolute;
          top: -2px; left: -2px; right: -2px; bottom: -2px;
          background: conic-gradient(from var(--angle), #be185d, #4f46e5, #ec4899, #8b5cf6, #be185d);
          border-radius: 26px;
          z-index: -1;
          animation: spin-angle 4s linear infinite;
        }
        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes spin-angle {
          to { --angle: 360deg; }
        }
      `}</style>

      <div className="mesh-gradient-bg flex items-center justify-center min-h-screen p-4 overflow-hidden relative">
        {/* Floating Orbs */}
        <div className="orb w-48 h-48 sm:w-72 sm:h-72 bg-pink-500/50 top-10 left-10"></div>
        <div className="orb w-40 h-40 sm:w-64 sm:h-64 bg-indigo-500/50 bottom-20 right-20" style={{animationDelay: '3s'}}></div>

        {/* Particle System */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDuration: `${Math.random() * 5 + 8}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}

        {/* Login Card */}
        <div ref={cardRef} className="relative w-full max-w-md transition-transform duration-200 ease-out" style={{ transformStyle: 'preserve-3d' }}>
          <div className="holographic-border">
            <div className="relative bg-black/60 backdrop-blur-xl p-6 sm:p-8 rounded-2xl text-white border border-white/10">
              {/* Geometric Pattern Overlay */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%2040L40%200H20L0%2020M40%2040V20L20%2040%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50"></div>

              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h1 className="text-3xl sm:text-4xl font-bold font-serif mb-2">You're Invited</h1>
                  <p className="text-indigo-200">to join the Campus Connect community.</p>
                </div>

                {error && <p className="bg-red-500/30 text-red-200 p-3 rounded-md text-center mb-6">{error}</p>}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-indigo-200/80 mb-2">
                      Please present your name to enter
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-white/10 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
                      placeholder="e.g., abhymanu@acceptor"
                      required
                    />
                    <p className="text-xs text-white/40 mt-2">
                      Hint: Use a seeded user (`abhymanu@acceptor` or `random@user`).
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black/50 focus:ring-indigo-500 disabled:bg-indigo-400/50 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:-translate-y-1"
                  >
                    {loading ? 'Entering...' : 'Accept Invitation'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
