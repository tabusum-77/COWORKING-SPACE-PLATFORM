// ===========================
// Form Validators
// ===========================

export const required = (fieldName = 'This field') => ({
  required: `${fieldName} is required`,
});

export const emailValidator = {
  required: 'Email is required',
  pattern: {
    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    message: 'Please enter a valid email address',
  },
};

export const passwordValidator = {
  required: 'Password is required',
  minLength: {
    value: 8,
    message: 'Password must be at least 8 characters',
  },
  pattern: {
    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number',
  },
};

export const phoneValidator = {
  required: 'Phone number is required',
  pattern: {
    value: /^[6-9]\d{9}$/,
    message: 'Please enter a valid 10-digit Indian mobile number',
  },
};

export const nameValidator = {
  required: 'Name is required',
  minLength: {
    value: 2,
    message: 'Name must be at least 2 characters',
  },
  maxLength: {
    value: 50,
    message: 'Name cannot exceed 50 characters',
  },
  pattern: {
    value: /^[a-zA-Z\s'-]+$/,
    message: 'Name can only contain letters, spaces, hyphens, and apostrophes',
  },
};

export const confirmPasswordValidator = (getValues) => ({
  required: 'Please confirm your password',
  validate: (value) => value === getValues('password') || 'Passwords do not match',
});

export const urlValidator = {
  pattern: {
    value: /^https?:\/\/.+/,
    message: 'Please enter a valid URL starting with http:// or https://',
  },
};

export const priceValidator = {
  required: 'Price is required',
  min: {
    value: 0,
    message: 'Price cannot be negative',
  },
  max: {
    value: 1000000,
    message: 'Price seems too high',
  },
};

export const capacityValidator = {
  required: 'Capacity is required',
  min: {
    value: 1,
    message: 'Capacity must be at least 1',
  },
  max: {
    value: 10000,
    message: 'Capacity seems too large',
  },
};

export const seatsValidator = (maxCapacity) => ({
  required: 'Number of seats is required',
  min: {
    value: 1,
    message: 'At least 1 seat is required',
  },
  max: {
    value: maxCapacity || 9999,
    message: `Maximum capacity is ${maxCapacity || 9999} seats`,
  },
});

export const descriptionValidator = {
  required: 'Description is required',
  minLength: {
    value: 50,
    message: 'Description must be at least 50 characters',
  },
  maxLength: {
    value: 2000,
    message: 'Description cannot exceed 2000 characters',
  },
};

export const reviewValidator = {
  required: 'Review text is required',
  minLength: {
    value: 10,
    message: 'Review must be at least 10 characters',
  },
  maxLength: {
    value: 500,
    message: 'Review cannot exceed 500 characters',
  },
};

// ===========================
// Helper Validators (non-RHF)
// ===========================

export const isValidEmail = (email) => {
  return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
};

export const isValidPhone = (phone) => {
  return /^[6-9]\d{9}$/.test(phone);
};

export const isValidPassword = (password) => {
  return password && password.length >= 8 && /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password);
};

// ===========================
// Password Strength
// ===========================
export const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: '', color: '' };

  let score = 0;
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    longEnough: password.length >= 12,
  };

  Object.values(checks).forEach((pass) => { if (pass) score++; });

  if (score <= 2) return { score: 1, label: 'Weak', color: 'bg-red-500', textColor: 'text-red-500' };
  if (score <= 4) return { score: 2, label: 'Fair', color: 'bg-yellow-500', textColor: 'text-yellow-500' };
  if (score <= 5) return { score: 3, label: 'Good', color: 'bg-blue-500', textColor: 'text-blue-500' };
  return { score: 4, label: 'Strong', color: 'bg-green-500', textColor: 'text-green-500' };
};

export const getPasswordChecks = (password) => ({
  length: password?.length >= 8,
  uppercase: /[A-Z]/.test(password || ''),
  lowercase: /[a-z]/.test(password || ''),
  number: /\d/.test(password || ''),
  special: /[!@#$%^&*(),.?":{}|<>]/.test(password || ''),
});
