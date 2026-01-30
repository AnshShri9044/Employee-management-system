import React, { useState } from 'react';
import { getLocalStorage } from '../utils/localStorage';
import { AuthContext } from './AuthContext';

const AuthProvider = ({ children }) => {
  const [userData] = useState(() => {
    const { employees, admins } = getLocalStorage();
    return { employees, admins };
  });

  console.log("data in AuthProvider.jsx:", userData);

  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
