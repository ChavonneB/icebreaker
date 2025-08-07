import React,{ useState,useEffect } from 'react'
import NavBar from './components/NavBar'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Posts from './pages/Posts'
import PostDetail from './pages/PostDetail'
import Signup from './pages/Signup'
import CreatePost from './pages/CreatePost'
import UpdatePost from './pages/UpdatePost'
import ProtectedRoute from './components/ProtectedRoute';
import './App.css'
import { supabase } from './client'

function App() {
  const [query,setQuery] = useState("");
  const[session,setSession] = useState(null);

  useEffect(() => {
    // Get current session on load
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
    };

    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
       setSession(session);
      });

      return () => {
        listener.subscription.unsubscribe();
      };
    }, []);

  return (
    
      <Router>
        <NavBar onSearch={(val) => setQuery(val)} session={session} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/posts" element={<Posts searchQuery={query}/> }/>
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/signup" element={<Signup />} /> 
         {/* Protected  Routes */}
         <Route
          path="/new"
          element={
            <ProtectedRoute session={session}>
              <CreatePost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/update"
          element={
            <ProtectedRoute session={session}>
              <UpdatePost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <ProtectedRoute session={session}>
              <UpdatePost />
            </ProtectedRoute>
          }
        />
        </Routes>
    </Router>
  )
}

export default App
