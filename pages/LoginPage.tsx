import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { mockLogin } from '../store';
import { Compass } from 'lucide-react';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    mockLogin(); // Updates Zustand state
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-200">
             <Compass className="text-white w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Selamat Datang Kembali</h1>
          <p className="text-slate-500">Masuk untuk melanjutkan petualanganmu.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input 
              type="email" 
              defaultValue="dimas@example.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              defaultValue="password123"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" 
            />
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-slate-600">
               <input type="checkbox" className="mr-2 rounded text-primary-600 focus:ring-primary-500" />
               Ingat saya
            </label>
            <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">Lupa Password?</a>
          </div>

          <Button fullWidth size="lg" type="submit" className="shadow-lg shadow-primary-200">
            Masuk
          </Button>
        </form>

        <div className="mt-6 text-center">
           <p className="text-slate-500 text-sm">Belum punya akun? <a href="#" className="text-primary-600 font-bold hover:underline">Daftar Sekarang</a></p>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6">
           <button className="w-full flex items-center justify-center px-4 py-3 border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-50 transition">
             <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5 mr-3" alt="Google" />
             Masuk dengan Google
           </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;