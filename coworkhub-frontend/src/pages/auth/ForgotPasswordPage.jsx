import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import authService from '../../services/authService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';
import Logo from '../../components/common/Logo';

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.forgotPassword(data.email);
      toast.success('Reset email sent! Check your inbox.');
      setSent(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-navy-950 px-4 sm:px-6 lg:px-8 noise font-semibold">
      <div className="w-full max-w-md bg-white dark:bg-navy-900 border border-gray-100 dark:border-gray-800 rounded-[24px] p-8 shadow-xl flex flex-col gap-6">
        <div className="text-center flex flex-col items-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <Logo showText={true} />
          </Link>
          <h1 className="text-2xl font-black text-[#0B1F44] dark:text-white tracking-tight">Forgot Password</h1>
          <p className="text-xs text-gray-500 mt-2 font-medium">Enter your registered email address to receive reset instructions.</p>
        </div>

        {sent ? (
          <div className="p-4 bg-green-50 dark:bg-green-950/20 text-green-600 rounded-xl text-center text-sm font-semibold">
            We have dispatched password reset instructions to your email address if it exists in our system.
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input
              label="Work Email"
              type="email"
              placeholder="john.doe@company.com"
              error={errors.email}
              {...register("email", { required: "Email is required" })}
            />
            <Button type="submit" isLoading={loading} className="w-full py-3.5 rounded-[14px] font-bold">
              Request Reset Link
            </Button>
          </form>
        )}

        <p className="text-center text-xs text-gray-500 font-medium mt-2">
          Back to{' '}
          <Link to="/login" className="text-primary-500 hover:text-primary-600 font-bold">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
