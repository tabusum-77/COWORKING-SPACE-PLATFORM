import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Logo from '../../components/common/Logo';

export default function RegisterPage() {
  const { register: signup } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("password");

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await signup({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        phone: data.phone
      });
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-[#0B1F44] font-semibold">
      {/* Side banner */}
      <div className="lg:col-span-5 hidden lg:flex flex-col justify-center gap-10 p-12 bg-gray-900 text-white noise relative overflow-hidden">
        {/* blobs */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary-600/20 blur-[100px]" />
        
        <Link to="/" className="flex items-center gap-2 relative z-10 shrink-0">
          <Logo variant="light" showTagline={true} />
        </Link>

        <div className="relative z-10 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 text-xs font-bold uppercase tracking-widest text-primary-400">
              <span>WORK. CONNECT. GROW.</span>
              <span className="text-[10px] text-gray-400 tracking-wider font-semibold">Co-Working Spaces. Elevated.</span>
            </div>
            <h2 className="text-3xl font-extrabold leading-tight text-white">
              Join Alpha SpaceX Today
            </h2>
            <p className="text-sm text-gray-300 font-medium leading-relaxed max-w-sm">
              Create an account to browse high-focus workspaces, book tables, check schedules or complete secure mock transactions.
            </p>
          </div>

          {/* Premium realistic coworking office image */}
          <div className="relative overflow-hidden rounded-[24px] shadow-2xl border border-white/10 group aspect-[16/10] shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" 
              alt="Premium Coworking Office Room" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Subtle dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
            
            {/* Floating feature badges */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 text-[10px] font-extrabold text-white z-10">
              <span className="px-2.5 py-1 rounded-full bg-[#0B1F44]/90 backdrop-blur-sm border border-white/10 shadow-sm">✓ 2500+ Workspaces</span>
              <span className="px-2.5 py-1 rounded-full bg-[#0B1F44]/90 backdrop-blur-sm border border-white/10 shadow-sm">✓ 50+ Cities</span>
              <span className="px-2.5 py-1 rounded-full bg-[#0B1F44]/90 backdrop-blur-sm border border-white/10 shadow-sm">✓ 24/7 Access</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-500 font-medium relative z-10 shrink-0">
          © 2026 Alpha SpaceX. All Rights Reserved.
        </p>
      </div>

      {/* Form column */}
      <div className="lg:col-span-7 flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16 overflow-y-auto">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div>
            <h1 className="text-3xl font-black text-[#0B1F44] dark:text-white tracking-tight">Create Account</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium">Sign up for a platform membership in seconds.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="First Name"
                placeholder="John"
                error={errors.firstName}
                {...register("firstName", { required: "Required" })}
              />
              <Input
                label="Last Name"
                placeholder="Doe"
                error={errors.lastName}
                {...register("lastName", { required: "Required" })}
              />
            </div>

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

            <Input
              label="Phone Number"
              placeholder="+91 99999 99999"
              error={errors.phone}
              {...register("phone")}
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

            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              error={errors.confirmPassword}
              {...register("confirmPassword", {
                required: "Confirm password is required",
                validate: value => value === password || "Passwords do not match"
              })}
            />

            <Button type="submit" isLoading={loading} className="py-3.5 mt-4 font-bold rounded-[14px]">
              Sign Up
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 hover:text-primary-600 font-bold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
