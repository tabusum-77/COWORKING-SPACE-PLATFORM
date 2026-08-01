// ===========================
// API Endpoints
// ===========================
export const API_ENDPOINTS = {
  // Auth
  AUTH_LOGIN: '/auth/login',
  AUTH_REGISTER: '/auth/register',
  AUTH_FORGOT_PASSWORD: '/auth/forgot-password',
  AUTH_RESET_PASSWORD: '/auth/reset-password',
  AUTH_PROFILE: '/auth/profile',
  AUTH_CHANGE_PASSWORD: '/auth/change-password',
  AUTH_UPDATE_AVATAR: '/auth/avatar',

  // Workspaces
  WORKSPACES: '/workspaces',
  WORKSPACES_FEATURED: '/workspaces/featured',
  WORKSPACES_CATEGORIES: '/workspaces/categories',

  // Bookings
  BOOKINGS: '/bookings',
  BOOKINGS_USER: '/bookings/user',
  BOOKINGS_CHECK_AVAILABILITY: '/bookings/check-availability',

  // Reviews
  REVIEWS: '/reviews',

  // Favorites
  FAVORITES: '/favorites',

  // Notifications
  NOTIFICATIONS: '/notifications',

  // Payments
  PAYMENTS: '/payments',

  // Admin
  ADMIN_STATS: '/admin/stats',
  ADMIN_USERS: '/admin/users',
  ADMIN_REVENUE_CHART: '/admin/revenue-chart',
  ADMIN_BOOKINGS_CHART: '/admin/bookings-chart',
};

// ===========================
// Workspace Categories
// ===========================
export const WORKSPACE_CATEGORIES = [
  {
    id: 'MEETING_ROOM',
    label: 'Meeting Rooms',
    icon: 'Users',
    description: 'Professional meeting spaces for teams',
    color: 'bg-blue-100 text-blue-700',
    gradient: 'from-blue-400 to-blue-600',
    count: 120,
  },
  {
    id: 'PRIVATE_CABIN',
    label: 'Private Cabins',
    icon: 'Home',
    description: 'Quiet private spaces for focused work',
    color: 'bg-indigo-100 text-indigo-700',
    gradient: 'from-indigo-400 to-indigo-600',
    count: 85,
  },
  {
    id: 'CONFERENCE_HALL',
    label: 'Conference Halls',
    icon: 'Monitor',
    description: 'Large halls for conferences & events',
    color: 'bg-purple-100 text-purple-700',
    gradient: 'from-purple-400 to-purple-600',
    count: 45,
  },
  {
    id: 'OPEN_DESK',
    label: 'Open Desks',
    icon: 'Layout',
    description: 'Flexible open seating in shared spaces',
    color: 'bg-green-100 text-green-700',
    gradient: 'from-green-400 to-emerald-600',
    count: 200,
  },
  {
    id: 'EVENT_SPACE',
    label: 'Event Spaces',
    icon: 'Star',
    description: 'Versatile spaces for workshops & events',
    color: 'bg-orange-100 text-orange-700',
    gradient: 'from-orange-400 to-orange-600',
    count: 30,
  },
  {
    id: 'PREMIUM_LOUNGE',
    label: 'Premium Lounges',
    icon: 'Coffee',
    description: 'Upscale lounges with premium amenities',
    color: 'bg-pink-100 text-pink-700',
    gradient: 'from-pink-400 to-rose-600',
    count: 20,
  },
];

// ===========================
// Amenities List
// ===========================
export const AMENITIES = [
  { id: 'WIFI', label: 'High-Speed WiFi', icon: 'Wifi' },
  { id: 'AC', label: 'Air Conditioning', icon: 'Wind' },
  { id: 'PARKING', label: 'Parking', icon: 'Car' },
  { id: 'PROJECTOR', label: 'Projector', icon: 'Monitor' },
  { id: 'COFFEE', label: 'Coffee & Tea', icon: 'Coffee' },
  { id: 'WHITEBOARD', label: 'Whiteboard', icon: 'Square' },
  { id: 'PHONE_BOOTH', label: 'Phone Booth', icon: 'Phone' },
  { id: 'LOCKER', label: 'Lockers', icon: 'Lock' },
  { id: 'PRINTER', label: 'Printer/Scanner', icon: 'Printer' },
  { id: 'RECEPTION', label: 'Reception', icon: 'UserCheck' },
  { id: 'KITCHEN', label: 'Kitchen', icon: 'UtensilsCrossed' },
  { id: 'STANDING_DESK', label: 'Standing Desk', icon: 'ArrowUpFromLine' },
  { id: 'TV', label: 'Smart TV', icon: 'Tv' },
  { id: 'VIDEO_CONF', label: 'Video Conferencing', icon: 'Video' },
  { id: 'SECURITY', label: '24/7 Security', icon: 'Shield' },
];

// ===========================
// Booking Statuses
// ===========================
export const BOOKING_STATUSES = {
  PENDING: {
    label: 'Pending',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    darkColor: 'dark:bg-yellow-900/30 dark:text-yellow-400',
    dot: 'bg-yellow-500',
  },
  CONFIRMED: {
    label: 'Confirmed',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    darkColor: 'dark:bg-blue-900/30 dark:text-blue-400',
    dot: 'bg-blue-500',
  },
  ACTIVE: {
    label: 'Active',
    color: 'bg-green-100 text-green-700 border-green-200',
    darkColor: 'dark:bg-green-900/30 dark:text-green-400',
    dot: 'bg-green-500',
  },
  COMPLETED: {
    label: 'Completed',
    color: 'bg-gray-100 text-gray-700 border-gray-200',
    darkColor: 'dark:bg-gray-700/50 dark:text-gray-300',
    dot: 'bg-gray-500',
  },
  CANCELLED: {
    label: 'Cancelled',
    color: 'bg-red-100 text-red-700 border-red-200',
    darkColor: 'dark:bg-red-900/30 dark:text-red-400',
    dot: 'bg-red-500',
  },
  REJECTED: {
    label: 'Rejected',
    color: 'bg-red-100 text-red-700 border-red-200',
    darkColor: 'dark:bg-red-900/30 dark:text-red-400',
    dot: 'bg-red-500',
  },
};

// ===========================
// Payment Methods
// ===========================
export const PAYMENT_METHODS = [
  { id: 'CREDIT_CARD', label: 'Credit Card' },
  { id: 'DEBIT_CARD', label: 'Debit Card' },
  { id: 'UPI', label: 'UPI' },
  { id: 'NET_BANKING', label: 'Net Banking' },
  { id: 'WALLET', label: 'Wallet' },
];

// ===========================
// Indian Cities
// ===========================
export const CITIES = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Surat',
  'Lucknow',
  'Kanpur',
  'Nagpur',
  'Indore',
  'Thane',
  'Bhopal',
  'Visakhapatnam',
  'Pimpri-Chinchwad',
  'Patna',
  'Vadodara',
  'Ghaziabad',
  'Ludhiana',
  'Agra',
  'Nashik',
  'Faridabad',
  'Meerut',
  'Rajkot',
  'Kalyan-Dombivali',
  'Vasai-Virar',
  'Varanasi',
  'Srinagar',
  'Aurangabad',
  'Dhanbad',
  'Amritsar',
  'Navi Mumbai',
  'Allahabad',
  'Ranchi',
  'Howrah',
  'Coimbatore',
  'Jabalpur',
  'Gwalior',
  'Vijayawada',
  'Jodhpur',
  'Madurai',
  'Raipur',
  'Kota',
  'Guwahati',
  'Chandigarh',
  'Solapur',
  'Hubli-Dharwad',
  'Noida',
  'Gurugram',
];

// ===========================
// User Roles
// ===========================
export const USER_ROLES = {
  USER: 'ROLE_USER',
  ADMIN: 'ROLE_ADMIN',
};

// ===========================
// Notification Types
// ===========================
export const NOTIFICATION_TYPES = {
  BOOKING_CONFIRMED: {
    icon: 'CheckCircle',
    color: 'text-green-500',
    bg: 'bg-green-50 dark:bg-green-900/20',
  },
  BOOKING_CANCELLED: {
    icon: 'XCircle',
    color: 'text-red-500',
    bg: 'bg-red-50 dark:bg-red-900/20',
  },
  BOOKING_REJECTED: {
    icon: 'AlertCircle',
    color: 'text-red-500',
    bg: 'bg-red-50 dark:bg-red-900/20',
  },
  PAYMENT_SUCCESS: {
    icon: 'CreditCard',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  REVIEW_RECEIVED: {
    icon: 'Star',
    color: 'text-yellow-500',
    bg: 'bg-yellow-50 dark:bg-yellow-900/20',
  },
  SYSTEM: {
    icon: 'Bell',
    color: 'text-gray-500',
    bg: 'bg-gray-50 dark:bg-gray-700/50',
  },
};

// ===========================
// Sort Options
// ===========================
export const SORT_OPTIONS = [
  { value: 'latest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
];

// ===========================
// Pagination
// ===========================
export const DEFAULT_PAGE_SIZE = 12;
export const ADMIN_PAGE_SIZE = 10;

// ===========================
// Local Storage Keys
// ===========================
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
};
