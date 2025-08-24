import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';

const Auth = ({ onAuthenticated }) => {
  const [isLogin, setIsLogin] = useState(true);

  const handleLogin = (user) => {
    onAuthenticated(user);
  };

  const handleRegister = (user) => {
    onAuthenticated(user);
  };

  const switchToLogin = () => {
    setIsLogin(true);
  };

  const switchToRegister = () => {
    setIsLogin(false);
  };

  return (
    <div>
      {isLogin ? (
        <Login 
          onLogin={handleLogin}
          onSwitchToRegister={switchToRegister}
        />
      ) : (
        <Register 
          onRegister={handleRegister}
          onSwitchToLogin={switchToLogin}
        />
      )}
    </div>
  );
};

export default Auth; 