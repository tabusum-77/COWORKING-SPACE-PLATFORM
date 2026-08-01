import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import toast from 'react-hot-toast';
import authService from '../../services/authService';
import { User, Shield, Lock, Camera, Check, Sparkles } from 'lucide-react';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150',
];

export default function ProfilePage() {
  const { user, updateProfile, updateAvatar } = useAuth();
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [avatarUrlInput, setAvatarUrlInput] = useState(user?.avatarUrl || '');
  const [showAvatarOptions, setShowAvatarOptions] = useState(false);

  const { register: profileReg, handleSubmit: handleProfileSubmit, formState: { errors: profileErrors } } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
      address: user?.address || '',
      company: user?.company || '',
      occupation: user?.occupation || '',
      avatarUrl: user?.avatarUrl || ''
    }
  });

  const { register: passReg, handleSubmit: handlePassSubmit, reset: resetPassForm, watch, formState: { errors: passErrors } } = useForm();

  const newPassword = watch('newPassword');

  const onProfileSubmit = async (data) => {
    setProfileLoading(true);
    try {
      await updateProfile(data);
    } catch (error) {
      console.error(error);
    } finally {
      setProfileLoading(false);
    }
  };

  const onAvatarSelect = async (url) => {
    setAvatarUrlInput(url);
    try {
      await updateAvatar(url);
      setShowAvatarOptions(false);
    } catch (err) {
      console.error(err);
    }
  };

  const onPasswordSubmit = async (data) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    setPasswordLoading(true);
    try {
      await authService.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword
      });
      toast.success('Password updated successfully');
      resetPassForm();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Password update failed');
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 font-semibold">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
            <User size={24} className="text-primary-500" />
            Profile Settings
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">
            Manage your personal profile details, profile picture, and account security.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Avatar & Account Summary */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 text-center shadow-sm relative">
              <div className="relative w-28 h-28 mx-auto mb-4 group">
                <img 
                  src={avatarUrlInput || user?.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"} 
                  alt={user?.firstName} 
                  className="w-28 h-28 rounded-3xl object-cover border-2 border-primary-500/20 shadow-md"
                />
                <button
                  type="button"
                  onClick={() => setShowAvatarOptions(!showAvatarOptions)}
                  className="absolute bottom-0 right-0 p-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl shadow-lg transition-transform hover:scale-110"
                  title="Change Picture"
                >
                  <Camera size={16} />
                </button>
              </div>

              <h3 className="font-extrabold text-gray-950 dark:text-white text-lg">
                {user?.firstName} {user?.lastName}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{user?.email}</p>

              <div className="flex justify-center gap-2 mt-4">
                <Badge variant={user?.roles?.includes('ROLE_ADMIN') ? 'info' : 'success'}>
                  {user?.roles?.includes('ROLE_ADMIN') ? 'Administrator' : 'Member'}
                </Badge>
                <Badge variant={user?.emailVerified ? 'success' : 'neutral'}>
                  {user?.emailVerified ? 'Verified' : 'Unverified'}
                </Badge>
              </div>

              {/* Preset Avatar Selection Dropdown/Grid */}
              {showAvatarOptions && (
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-3 text-left">
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Choose Preset Avatar</span>
                  <div className="grid grid-cols-3 gap-2">
                    {PRESET_AVATARS.map((url, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => onAvatarSelect(url)}
                        className={`w-14 h-14 rounded-2xl overflow-hidden border-2 transition-all ${
                          avatarUrlInput === url ? 'border-primary-500 ring-2 ring-primary-500/20' : 'border-transparent hover:border-gray-300'
                        }`}
                      >
                        <img src={url} alt="Avatar option" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>

                  <div className="mt-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Image URL</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="https://..."
                        value={avatarUrlInput}
                        onChange={(e) => setAvatarUrlInput(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => onAvatarSelect(avatarUrlInput)}
                        className="px-3 py-2 text-xs font-bold bg-primary-600 text-white rounded-xl hover:bg-primary-700 shrink-0"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Details Card */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col gap-3">
              <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider mb-1">Account Info</h4>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">User ID</span>
                <span className="font-mono text-gray-900 dark:text-white">#{user?.id}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">Phone</span>
                <span className="text-gray-900 dark:text-white">{user?.phone || 'Not set'}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">Occupation</span>
                <span className="text-gray-900 dark:text-white">{user?.occupation || 'Not set'}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-medium">Company</span>
                <span className="text-gray-900 dark:text-white">{user?.company || 'Not set'}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Edit Forms */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Personal Details Form */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
              <h2 className="text-base font-extrabold text-gray-950 dark:text-white mb-6 flex items-center gap-2">
                <User size={18} className="text-primary-500" />
                Personal Information
              </h2>
              <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    error={profileErrors.firstName}
                    {...profileReg("firstName", { required: "First name is required" })}
                  />
                  <Input
                    label="Last Name"
                    error={profileErrors.lastName}
                    {...profileReg("lastName", { required: "Last name is required" })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Phone Number"
                    placeholder="+91 99999 99999"
                    error={profileErrors.phone}
                    {...profileReg("phone")}
                  />
                  <Input
                    label="Occupation / Title"
                    placeholder="e.g. Senior Software Engineer"
                    error={profileErrors.occupation}
                    {...profileReg("occupation")}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Company Name"
                    placeholder="e.g. SpaceX Innovations"
                    error={profileErrors.company}
                    {...profileReg("company")}
                  />
                  <Input
                    label="Address / Location"
                    placeholder="e.g. Indiranagar, Bangalore"
                    error={profileErrors.address}
                    {...profileReg("address")}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Bio (Brief Description)</label>
                  <textarea
                    placeholder="Tell us about yourself..."
                    rows={3}
                    className="w-full px-4 py-3 text-xs font-medium bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 text-gray-900 dark:text-white"
                    {...profileReg("bio")}
                  />
                </div>

                <Button type="submit" isLoading={profileLoading} className="w-fit px-8 py-3 mt-2 rounded-xl text-xs font-bold">
                  Save Changes
                </Button>
              </form>
            </div>

            {/* Change Password Form */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
              <h2 className="text-base font-extrabold text-gray-950 dark:text-white mb-6 flex items-center gap-2">
                <Lock size={18} className="text-primary-500" />
                Change Password
              </h2>
              <form onSubmit={handlePassSubmit(onPasswordSubmit)} className="flex flex-col gap-5">
                <Input
                  label="Current Password"
                  type="password"
                  placeholder="••••••••"
                  error={passErrors.currentPassword}
                  {...passReg("currentPassword", { required: "Current password is required" })}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="New Password"
                    type="password"
                    placeholder="••••••••"
                    error={passErrors.newPassword}
                    {...passReg("newPassword", {
                      required: "New password is required",
                      minLength: { value: 6, message: "Password must be at least 6 characters" }
                    })}
                  />
                  <Input
                    label="Confirm New Password"
                    type="password"
                    placeholder="••••••••"
                    error={passErrors.confirmPassword}
                    {...passReg("confirmPassword", {
                      required: "Please confirm your password",
                      validate: val => val === newPassword || "Passwords do not match"
                    })}
                  />
                </div>

                <Button type="submit" isLoading={passwordLoading} className="w-fit px-8 py-3 mt-2 rounded-xl text-xs font-bold">
                  Update Password
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
