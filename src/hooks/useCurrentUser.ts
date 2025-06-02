import type { User } from '@/types';
import { mockUsers } from '@/lib/placeholder-data';
import { useState, useEffect, useCallback } from 'react';

// This is a mock hook. In a real app, you'd use a proper auth solution.
export function useCurrentUser(): User | null {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const updateUserState = useCallback(() => {
    const userFromStorage = localStorage.getItem('currentUser');
    if (userFromStorage) {
      const foundUser = mockUsers.find(u => u.id === userFromStorage);
      setCurrentUser(foundUser || null);
    } else {
      setCurrentUser(null);
    }
  }, []);

  useEffect(() => {
    updateUserState(); // Initial check

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'currentUser') {
        updateUserState();
      }
    };

    // Listen for storage changes from other tabs/windows
    window.addEventListener('storage', handleStorageChange);

    // Listen for custom event for same-tab updates
    const handleAuthChange = () => {
      updateUserState();
    };
    window.addEventListener('userAuthChanged', handleAuthChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userAuthChanged', handleAuthChange);
    };
  }, [updateUserState]);
  
  return currentUser;
}

// Mock login function - in a real app, this would hit an API
export const mockLogin = (userId: string): Promise<User | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.id === userId);
      if (user) {
        localStorage.setItem('currentUser', user.id);
        window.dispatchEvent(new CustomEvent('userAuthChanged')); // Dispatch custom event
        resolve(user);
      } else {
        resolve(null);
      }
    }, 300);
  });
};

// Mock logout function
export const mockLogout = (): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.removeItem('currentUser');
      window.dispatchEvent(new CustomEvent('userAuthChanged')); // Dispatch custom event
      resolve();
    }, 100);
  });
};
