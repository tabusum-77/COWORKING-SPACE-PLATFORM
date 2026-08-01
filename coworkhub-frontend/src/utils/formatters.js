import { format, formatDistance, isToday, isYesterday, parseISO } from 'date-fns';

// ===========================
// Currency Formatters
// ===========================
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatCurrencyCompact = (amount) => {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount}`;
};

// ===========================
// Date Formatters
// ===========================
export const formatDate = (date, formatStr = 'dd MMM yyyy') => {
  if (!date) return '-';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return format(d, formatStr);
  } catch {
    return '-';
  }
};

export const formatDateTime = (date) => {
  if (!date) return '-';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return format(d, 'dd MMM yyyy, hh:mm a');
  } catch {
    return '-';
  }
};

export const formatTime = (date) => {
  if (!date) return '-';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return format(d, 'hh:mm a');
  } catch {
    return '-';
  }
};

export const formatRelativeTime = (date) => {
  if (!date) return '-';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    if (isToday(d)) return `Today at ${format(d, 'hh:mm a')}`;
    if (isYesterday(d)) return `Yesterday at ${format(d, 'hh:mm a')}`;
    return formatDistance(d, new Date(), { addSuffix: true });
  } catch {
    return '-';
  }
};

export const formatDateRange = (start, end) => {
  if (!start) return '-';
  const s = formatDate(start, 'dd MMM');
  const e = end ? formatDate(end, 'dd MMM yyyy') : '';
  return e ? `${s} – ${e}` : s;
};

// ===========================
// Number Formatters
// ===========================
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return new Intl.NumberFormat('en-IN').format(num);
};

export const formatCompactNumber = (num) => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return String(num);
};

// ===========================
// Rating Formatter
// ===========================
export const formatRating = (rating) => {
  if (!rating && rating !== 0) return '0.0';
  return Number(rating).toFixed(1);
};

// ===========================
// Name Formatters
// ===========================
export const formatFullName = (firstName, lastName) => {
  const parts = [firstName, lastName].filter(Boolean);
  return parts.join(' ') || 'Unknown';
};

export const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

// ===========================
// Duration Calculator
// ===========================
export const calculateDuration = (startDate, endDate, startTime, endTime) => {
  try {
    const start = new Date(`${startDate}T${startTime}`);
    const end = new Date(`${endDate}T${endTime}`);
    const diffMs = end - start;
    if (diffMs <= 0) return null;
    const diffHours = diffMs / (1000 * 60 * 60);
    const diffDays = Math.floor(diffHours / 24);
    const remainingHours = diffHours % 24;
    if (diffDays > 0 && remainingHours > 0) {
      return { days: diffDays, hours: Math.ceil(remainingHours), total: diffHours };
    }
    if (diffDays > 0) return { days: diffDays, hours: 0, total: diffHours };
    return { days: 0, hours: Math.ceil(diffHours), total: diffHours };
  } catch {
    return null;
  }
};

// ===========================
// Price Calculator
// ===========================
export const calculateBookingPrice = (
  pricePerHour,
  pricePerDay,
  startDate,
  endDate,
  startTime,
  endTime,
  seats = 1
) => {
  const duration = calculateDuration(startDate, endDate, startTime, endTime);
  if (!duration) return 0;

  let total = 0;
  if (duration.days > 0) {
    total = duration.days * pricePerDay * seats;
    if (duration.hours > 0) {
      total += duration.hours * pricePerHour * seats;
    }
  } else {
    total = duration.hours * pricePerHour * seats;
  }
  return Math.round(total);
};

// ===========================
// File Size Formatter
// ===========================
export const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

// ===========================
// Truncate Text
// ===========================
export const truncate = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

// ===========================
// Color by Category
// ===========================
export const getCategoryColor = (category) => {
  const colors = {
    MEETING_ROOM: 'blue',
    PRIVATE_CABIN: 'indigo',
    CONFERENCE_HALL: 'purple',
    OPEN_DESK: 'green',
    EVENT_SPACE: 'orange',
    PREMIUM_LOUNGE: 'pink',
  };
  return colors[category] || 'gray';
};

// ===========================
// Avatar Color Generator
// ===========================
export const getAvatarColor = (name) => {
  const colors = [
    'bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500',
    'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500',
    'bg-teal-500', 'bg-cyan-500',
  ];
  if (!name) return colors[0];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

// ===========================
// Build Query String
// ===========================
export const buildQueryString = (params) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      if (Array.isArray(value)) {
        value.forEach((v) => query.append(key, v));
      } else {
        query.append(key, value);
      }
    }
  });
  return query.toString();
};

// ===========================
// Debounce
// ===========================
export const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

// ===========================
// Sleep
// ===========================
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ===========================
// Check if Mobile
// ===========================
export const isMobile = () => window.innerWidth < 768;

// ===========================
// Scroll to top
// ===========================
export const scrollToTop = (smooth = true) => {
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
};

// ===========================
// Generate time slots
// ===========================
export const generateTimeSlots = (start = 6, end = 22, interval = 30) => {
  const slots = [];
  for (let h = start; h <= end; h++) {
    for (let m = 0; m < 60; m += interval) {
      if (h === end && m > 0) break;
      const hour = h.toString().padStart(2, '0');
      const minute = m.toString().padStart(2, '0');
      const time24 = `${hour}:${minute}`;
      const h12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
      const ampm = h < 12 ? 'AM' : 'PM';
      const label = `${h12}:${minute} ${ampm}`;
      slots.push({ value: time24, label });
    }
  }
  return slots;
};

// ===========================
// Unsplash image helpers
// ===========================
export const getWorkspaceImage = (seed) => {
  const ids = [
    'photo-1497366216548-37526070297c',
    'photo-1497366754035-f200968a6e72',
    'photo-1524758631624-e2822e304c36',
    'photo-1604328698692-f76ea9498e76',
    'photo-1497366811353-6870744d04b2',
    'photo-1568992687947-868a62a9f521',
    'photo-1587560699334-cc4ff634909a',
    'photo-1542744173-8e7e53415bb0',
    'photo-1497366412874-3415097a27e7',
    'photo-1511467687858-23d96c32e4ae',
  ];
  const index = (seed || 0) % ids.length;
  return `https://images.unsplash.com/${ids[index]}?w=800&q=80&fit=crop`;
};

export const getAvatarImage = (seed) => {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed || 'default'}`;
};
