import type { User } from '@/types';
import { mockUsers } from '@/lib/placeholder-data';
import { useState, useEffect } from 'react';

// This is a mock hook. In a real app, you'd use a proper auth solution.
export function useCurrentUser(): User | null {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Simulate fetching user data. For demo, pick the first admin user.
    // In a real app, this would involve checking a session or token.
    const userFromStorage = localStorage.getItem('currentUser');
    if (userFromStorage) {
      const foundUser = mockUsers.find(u => u.id === userFromStorage);
      setCurrentUser(foundUser || null);
    } else {
      // Default to no user or a guest state if desired
      // For this example, let's default to null for not logged in
       setCurrentUser(null); 
    }
  }, []);
  
  return currentUser;
}

// Mock login function - in a real app, this would hit an API
export const mockLogin = (userId: string): Promise<User | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.id === userId);
      if (user) {
        localStorage.setItem('currentUser', user.id);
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
      resolve();
    }, 100);
  });
};
