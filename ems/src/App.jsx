import React, { useContext, useEffect, useState } from 'react';
import Login from './components/Auth/Login';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
import { AuthContext } from './context/AuthContext';

const App = () => {
  const [user, setUser] = useState(null);
    const [loggedInUser, setLoggedInUser] = useState(null);
  const AuthData = useContext(AuthContext);


  useEffect(() => {
    if(AuthData) {
      const loggedInUserFromStorage = localStorage.getItem('loggedInUser');
      if (loggedInUserFromStorage) {
        try {
          const parsedUser = JSON.parse(loggedInUserFromStorage);
          // Validate the user exists in our data before restoring session
          if(parsedUser.role === 'admin' && parsedUser.email === 'admin@me.com') {
            setUser('admin');
          } else if(parsedUser.role === 'employee'){
            const employee = AuthData.employees.find(e => e.email === parsedUser.email);
            if (employee) {
              setLoggedInUser(employee);
              setUser('employee');
            } else {
              localStorage.removeItem('loggedInUser');
              setUser(null);
            }
          } else {
            localStorage.removeItem('loggedInUser');
            setUser(null);
          }
        } catch (error) {
          localStorage.removeItem('loggedInUser');
          setUser(null);
        }
      }
    }
  }, [AuthData]);

  const handleLogin = (email, password) => {
    if (email === 'admin@me.com' && password === '123') {
      setUser('admin');
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', email }));
    } else if (AuthData) {
      const employee= AuthData.employees.find(e => e.email === email && e.password === password)
      if(employee){
      setUser('employee');
      setLoggedInUser(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', email }));
      
    }
    
    } else {
      alert("invalid");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    setLoggedInUser(null);
  };

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}
      {user === 'admin' ? <AdminDashboard handleLogout={handleLogout} /> : (user === 'employee' ? <EmployeeDashboard data={loggedInUser} handleLogout={handleLogout} /> : null)}
    </>
  );
};

export default App;
