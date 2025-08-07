// src/pages/Posts.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client';
import './Posts.css';

const Posts = ({ searchQuery }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('IceBreaker')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error fetching posts:', error);
      } else {
        setPosts(data);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchQuery?.toLowerCase() || '')
  );

  return (
    <div className="posts-container">
      <h2>All Posts</h2>

      {filteredPosts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        filteredPosts.map(post => (
          <div key={post.id} className="post-card">
            <Link to={`/posts/${post.id}`}>
              <h3>{post.title}</h3>
            </Link>
            <p>{post.content?.slice(0, 100)}...</p>
            <small>{new Date(post.created_at).toLocaleDateString()}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default Posts;
