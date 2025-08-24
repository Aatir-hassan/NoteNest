
import { useEffect, useState } from "react";
import {Header} from './components/Header';
import Auth from './components/Auth';
import './App.css';
import { Addtasklist }  from './components/Addtasklist';
import {TaskCont}  from './components/TaskCont';
import { Footer } from './components/Footer';
import { addDemoUser } from './utils/demoData';


function App() {
  
  const [tasklist, setTasklist] = useState(JSON.parse(localStorage.getItem("tasklist")) || []);
  const [editlist, setEditlist] = useState([]);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("currentUser")) || null);
  
  useEffect(()=> {
    // Add demo user for testing
    addDemoUser();
    
    localStorage.setItem("tasklist", JSON.stringify(tasklist))
    if (user) {
      localStorage.setItem("username", user.name);
    }
  
  }, [tasklist, user]);

  const handleAuthenticated = (authenticatedUser) => {
    setUser(authenticatedUser);
  };

  const handleLogout = () => {
    setUser(null);
    // Clear user-specific data
    localStorage.removeItem("currentUser");
    localStorage.removeItem("username");
  };
  
  // If user is not authenticated, show auth screen
  if (!user) {
    return (
      <div className="App">
        <Auth onAuthenticated={handleAuthenticated} />
      </div>
    );
  }
  
  return (
    <div className="App">
      <Header user={user} onLogout={handleLogout} />
      <Addtasklist
        tasklist={tasklist}
        setTasklist={setTasklist}
        editlist={editlist}
        setEditlist={setEditlist}
      />
      <TaskCont
        tasklist={tasklist}
        setTasklist={setTasklist}
        editlist={editlist}
        setEditlist={setEditlist}
      />
      <Footer/>
    </div>
  );
}

export default App;
