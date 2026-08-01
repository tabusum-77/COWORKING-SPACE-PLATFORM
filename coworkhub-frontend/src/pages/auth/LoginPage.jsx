import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Logo from '../../components/common/Logo';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('USER');

  const { register, handleSubmit, formState: { errors } } = useForm();
  const from = location.state?.from?.pathname || "/dashboard";

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const user = await login({
        email: data.email,
        password: data.password,
        role: selectedRole
      });

      const isAdmin = user.roles && (user.roles.includes('ROLE_ADMIN') || user.roles.includes('ADMIN'));

      if (selectedRole === 'ADMIN') {
        if (!isAdmin) {
          toast.error('Access denied. This account is not registered for the selected role.');
          return;
        }
        navigate('/admin/dashboard');
      } else {
        if (isAdmin) {
          navigate('/admin/dashboard');
        } else {
          navigate(from, { replace: true });
        }
      }
    } catch (error) {
      console.error('Login authentication error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-[#0B1F44] font-semibold">
      {/* Side banner */}
      <div className="lg:col-span-5 hidden lg:flex flex-col justify-between p-12 bg-gray-900 text-white noise relative overflow-hidden">
        {/* blobs */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary-600/20 blur-[100px]" />
        
        <Link to="/" className="flex items-center gap-2 relative z-10">
          <Logo variant="light" showTagline={true} />
        </Link>

        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">
            <Sparkles size={14} />
            <span>WORK. CONNECT. GROW.</span>
          </div>
          <h2 className="text-3xl font-extrabold leading-tight text-white">
            Access Premium Startup Workspaces
          </h2>
          <p className="text-sm text-gray-300 font-medium leading-relaxed max-w-sm">
            Log in to schedule hours, reserve cabins, manage invoices, or edit profile preferences.
          </p>
        </div>

        <p className="text-xs text-gray-500 font-medium relative z-10">
          © 2026 Alpha SpaceX. All Rights Reserved.
        </p>
      </div>

      {/* Form column */}
      <div className="lg:col-span-7 flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div>
            <h1 className="text-3xl font-black text-[#0B1F44] dark:text-white tracking-tight">Welcome Back</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium">Please login with your registered work credentials.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <Input
              label="Work Email"
              type="email"
              placeholder="john.doe@company.com"
              error={errors.email}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email format"
                }
              })}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                error={errors.password}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters"
                  }
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-[44px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="flex justify-between items-center text-xs font-semibold">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500 dark:text-gray-400 select-none">
                <input type="checkbox" className="w-4.5 h-4.5 accent-primary-500 rounded border-gray-250 dark:border-gray-800" />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-primary-500 hover:text-primary-600">
                Forgot password?
              </Link>
            </div>

            {/* Role Selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Login As Role</label>
              <div className="grid grid-cols-2 gap-3">
                <label className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedRole === 'USER' 
                    ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-950/20 text-primary-600 font-bold' 
                    : 'border-gray-200 dark:border-gray-800 text-gray-500 hover:border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="roleSelection"
                    value="USER"
                    checked={selectedRole === 'USER'}
                    onChange={() => setSelectedRole('USER')}
                    className="accent-primary-500"
                  />
                  <span className="text-xs">User</span>
                </label>
                <label className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedRole === 'ADMIN' 
                    ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-950/20 text-primary-600 font-bold' 
                    : 'border-gray-200 dark:border-gray-800 text-gray-500 hover:border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="roleSelection"
                    value="ADMIN"
                    checked={selectedRole === 'ADMIN'}
                    onChange={() => setSelectedRole('ADMIN')}
                    className="accent-primary-500"
                  />
                  <span className="text-xs">Admin</span>
                </label>
              </div>
            </div>

            <Button type="submit" isLoading={loading} className="py-3.5 mt-2 font-bold rounded-[14px]">
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 font-medium mt-4">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-500 hover:text-primary-600 font-bold">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
