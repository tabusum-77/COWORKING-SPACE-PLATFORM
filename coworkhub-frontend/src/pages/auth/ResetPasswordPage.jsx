import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import authService from '../../services/authService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';
import Logo from '../../components/common/Logo';

export default function ResetPasswordPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("newPassword");

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.resetPassword(data.email, data.newPassword);
      toast.success('Password updated successfully! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Password update failed');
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
          <h1 className="text-2xl font-black text-[#0B1F44] dark:text-white tracking-tight">Reset Password</h1>
          <p className="text-xs text-gray-500 mt-2 font-medium">Define your new Alpha SpaceX account credentials below.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Email Confirmation"
            type="email"
            defaultValue={email}
            error={errors.email}
            {...register("email", { required: "Confirm email to verify" })}
          />

          <Input
            label="New Password"
            type="password"
            placeholder="••••••••"
            error={errors.newPassword}
            {...register("newPassword", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters"
              }
            })}
          />

          <Input
            label="Confirm New Password"
            type="password"
            placeholder="••••••••"
            error={errors.confirmNewPassword}
            {...register("confirmNewPassword", {
              required: "Confirm password is required",
              validate: value => value === password || "Passwords do not match"
            })}
          />

          <Button type="submit" isLoading={loading} className="w-full py-3.5 rounded-[14px] font-bold">
            Update Password
          </Button>
        </form>
      </div>
    </div>
  );
}
