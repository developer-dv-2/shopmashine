import { useEffect } from 'react';

export function useAdminAuth() {
  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      window.location.href = '/admin/login';
      return;
    }

    try {
      const adminData = JSON.parse(token);
      if (!adminData.user || adminData.user.role !== 'admin') {
        localStorage.removeItem('admin_token');
        window.location.href = '/admin/login';
      }
    } catch (error) {
      localStorage.removeItem('admin_token');
      window.location.href = '/admin/login';
    }
  }, []);

  const getAdminUser = () => {
    const token = localStorage.getItem('admin_token');
    if (!token) return null;
    
    try {
      const adminData = JSON.parse(token);
      return adminData.user;
    } catch (error) {
      return null;
    }
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    window.location.href = '/admin/login';
  };

  return {
    getAdminUser,
    logout,
  };
}