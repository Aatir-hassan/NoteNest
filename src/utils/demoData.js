// Demo user data for testing
export const addDemoUser = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Check if demo user already exists
  const demoUserExists = users.find(user => user.email === 'demo@example.com');
  
  if (!demoUserExists) {
    const demoUser = {
      id: 'demo-user-123',
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'demo123',
      createdAt: new Date().toISOString()
    };
    
    users.push(demoUser);
    localStorage.setItem('users', JSON.stringify(users));
    console.log('Demo user added successfully!');
    console.log('Email: demo@example.com');
    console.log('Password: demo123');
  } else {
    console.log('Demo user already exists!');
    console.log('Email: demo@example.com');
    console.log('Password: demo123');
  }
};

// Function to clear all users (for testing)
export const clearAllUsers = () => {
  localStorage.removeItem('users');
  localStorage.removeItem('currentUser');
  console.log('All users cleared!');
};

// Function to get all users (for debugging)
export const getAllUsers = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  console.log('All registered users:', users);
  return users;
}; 