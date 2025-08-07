// src/pages/PostDetail.jsx
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../client';
import './PostDetail.css';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // Fetch post
  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase
        .from('IceBreaker')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error("❌ Fetch error:", error);
      } else {
        console.log("✅ Fetched post:", data);
        setPost(data);
      }
    };

    fetchPost();
    fetchComments();
  }, [id]);

  // Fetch comments (flags)
  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('flag')
      .select('*')
      .eq('post_id', id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error("❌ Flag fetch error:", error);
    } else {
      setComments(data);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase
      .from('flag')
      .insert([{ content: newComment, post_id: id }])
      .select();

    if (error) {
      console.error("❌ Flag insert error:", error);
    } else {
      setNewComment("");
      fetchComments();
    }
  };

  const handleUpvote = async () => {
    const { data, error } = await supabase
      .from('IceBreaker')
      .update({ upvotes: (post.upvotes || 0) + 1 })
      .eq('id', post.id)
      .select()
      .single();

    if (error) {
      console.error("❌ Upvote error:", error);
    } else {
      setPost(data);
    }
  };

  if (!post) return <p>Loading post details...</p>;

  return (
    <div className="post-detail-container">
      <h2>{post.title}</h2>

      <div className="detail-card">
        {post.image_url && (
          <img src={post.image_url} alt={post.title} className="post-image" />
        )}

        <div className="detail-row">
          <span className="label">🆔 Post UUID:</span>
          <span className="value">{post.post_id || 'N/A'}</span>
        </div>

        <div className="detail-row">
          <span className="label">📅 Created:</span>
          <span className="value">{new Date(post.created_at).toLocaleString()}</span>
        </div>

        {post.content && (
          <div className="detail-row">
            <span className="label">📝 Content:</span>
            <span className="value">{post.content}</span>
          </div>
        )}

        <div className="detail-row">
          <span className="label">⏱️ Read time:</span>
          <span className="value">{post.readtime ? `${post.readtime} min` : 'N/A'}</span>
        </div>

        <div className="detail-row">
          <span className="label">👍 Upvotes:</span>
          <span className="value">{post.upvotes}</span>
          <button onClick={handleUpvote}>Upvote 🔼</button>
        </div>

        {post.repost_id && (
          <div className="detail-row">
            <span className="label">🔁 Repost ID:</span>
            <span className="value">{post.repost_id}</span>
          </div>
        )}
      </div>

      <div className="comments-section">
        <h3>💬 Comments</h3>

        {comments.length > 0 ? (
          <ul>
            {comments.map((comment) => (
              <li key={comment.id}>
                <strong>{new Date(comment.created_at).toLocaleString()}:</strong> {comment.content}
              </li>
            ))}
          </ul>
        ) : (
          <p>No comments yet.</p>
        )}

        <form onSubmit={handleCommentSubmit}>
          <input
            type="text"
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
          />
          <button type="submit">Submit</button>
        </form>
      </div>

      <Link to={`/edit/${post.id}`}>
        <button className="edit-button">Edit Post ✏️</button>
      </Link>
    </div>
  );
};

export default PostDetail;
