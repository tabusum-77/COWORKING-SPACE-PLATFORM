import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import { Settings, Save, Shield, Globe, Bell, Palette, Database, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [platformName, setPlatformName] = useState('Alpha SpaceX');
  const [tagline, setTagline] = useState('Smart Co-working Space Booking Platform');
  const [adminEmail, setAdminEmail] = useState('admin@alphaspacex.com');
  const [sessionTimeout, setSessionTimeout] = useState('60');
  const [maxBookingDays, setMaxBookingDays] = useState('30');
  const [maxSeatsPerBooking, setMaxSeatsPerBooking] = useState('10');
  const [enableNotifications, setEnableNotifications] = useState(true);
  const [enableEmailAlerts, setEnableEmailAlerts] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [currency, setCurrency] = useState('INR');
  const [timezone, setTimezone] = useState('Asia/Kolkata');

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Settings saved successfully!');
  };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
            <Settings size={24} className="text-primary-500" />
            Platform Settings
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">
            Configure platform defaults, security policies, and notification preferences.
          </p>
        </div>

        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
          {/* General Settings */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <Globe size={16} className="text-primary-600" />
              <h3 className="text-xs font-extrabold uppercase text-primary-600 tracking-wider">General Settings</h3>
            </div>
            <div className="flex flex-col gap-4">
              <SettingInput label="Platform Name" value={platformName} onChange={setPlatformName} />
              <SettingInput label="Tagline / Mission" value={tagline} onChange={setTagline} />
              <SettingInput label="Admin Contact Email" value={adminEmail} onChange={setAdminEmail} type="email" />
              <div className="grid grid-cols-2 gap-4">
                <SettingSelect label="Currency" value={currency} onChange={setCurrency} options={['INR', 'USD', 'EUR', 'GBP']} />
                <SettingSelect label="Timezone" value={timezone} onChange={setTimezone} options={['Asia/Kolkata', 'UTC', 'America/New_York', 'Europe/London']} />
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <Shield size={16} className="text-primary-600" />
              <h3 className="text-xs font-extrabold uppercase text-primary-600 tracking-wider">Security</h3>
            </div>
            <div className="flex flex-col gap-4">
              <SettingInput label="Session Timeout (minutes)" value={sessionTimeout} onChange={setSessionTimeout} type="number" />
              <SettingToggle label="Maintenance Mode" description="Disable public access temporarily" value={maintenanceMode} onChange={setMaintenanceMode} />
            </div>
          </div>

          {/* Booking Limits */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <Database size={16} className="text-primary-600" />
              <h3 className="text-xs font-extrabold uppercase text-primary-600 tracking-wider">Booking Limits</h3>
            </div>
            <div className="flex flex-col gap-4">
              <SettingInput label="Max Booking Duration (days)" value={maxBookingDays} onChange={setMaxBookingDays} type="number" />
              <SettingInput label="Max Seats Per Booking" value={maxSeatsPerBooking} onChange={setMaxSeatsPerBooking} type="number" />
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <Bell size={16} className="text-primary-600" />
              <h3 className="text-xs font-extrabold uppercase text-primary-600 tracking-wider">Notifications</h3>
            </div>
            <div className="flex flex-col gap-4">
              <SettingToggle label="Push Notifications" description="Send dashboard notifications to users" value={enableNotifications} onChange={setEnableNotifications} />
              <SettingToggle label="Email Alerts" description="Send email notifications for booking status changes" value={enableEmailAlerts} onChange={setEnableEmailAlerts} />
            </div>
          </div>

          {/* Save Button - full width */}
          <div className="lg:col-span-2 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-colors shadow-lg shadow-primary-500/10"
            >
              <Save size={14} />
              Save All Changes
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}

function SettingInput({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide block mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
      />
    </div>
  );
}

function SettingSelect({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wide block mb-1.5">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );
}

function SettingToggle({ label, description, value, onChange }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
      <div>
        <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{label}</span>
        {description && <p className="text-[10px] text-gray-500 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-700'}`}
      >
        <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${value ? 'left-[22px]' : 'left-0.5'}`} />
      </button>
    </div>
  );
}
