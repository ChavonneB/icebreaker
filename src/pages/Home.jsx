import { useState, useEffect } from 'react';
import { supabase } from '../client';
import IceBreakerLogo from '../assets/IceBreaker.png';
import './Home.css';

function Home() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      let query = supabase.from('IceBreaker').select('*').order('created_at', { ascending: false });

      if (searchTerm) {
        // Filter title OR content containing search term
        query = query.or(`title.ilike.%${searchTerm}%,content.ilike.%${searchTerm}%`);
      }

      if (filterCategory) {
        query = query.eq('category', filterCategory);
      }

      const { data, error } = await query;

      if (error) {
        console.error('❌ Error fetching posts:', error);
      } else {
        setPosts(data);
      }
    };

    fetchPosts();
  }, [searchTerm, filterCategory]);

  return (
    <>
      <div className='title-container'>
        <div className='logo-title'>
        <img src={IceBreakerLogo} className='logo' alt='IceBreaker Logo' />
        <h1 className='title'>IceBreaker</h1>
        </div>
        <p>Break the ice. Start the conversation.</p>
      </div>

      <div className='search-filter'>
        <input
          type='text'
          placeholder='Search posts by title or content...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='search-input'
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className='filter-select'
        >
          <option value=''>All Categories</option>
          <option value='question'>Question</option>
          <option value='announcement'>Announcement</option>
          <option value='discussion'>Discussion</option>
          {/* Add more categories as needed */}
        </select>
      </div>

      <div className='posts-feed'>
        {posts.length === 0 ? (
          <p>No posts found.</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className='post-card'>
              <h3>{post.title}</h3>
              <p>{post.content ? post.content.slice(0, 100) + '...' : 'No content available.'}</p>
              <small>{new Date(post.created_at).toLocaleDateString()}</small>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Home;
