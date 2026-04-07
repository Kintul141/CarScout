export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem('carscout_user') || 'null');
  } catch (error) {
    return null;
  }
};

export const setStoredUser = (user) => {
  localStorage.setItem('carscout_user', JSON.stringify(user));
};

export const clearStoredUser = () => {
  localStorage.removeItem('carscout_user');
};

export const getHomePathByRole = (role) => {
  if (role === 'seller') return '/seller';
  if (role === 'admin') return '/admin';
  return '/buyer';
};
