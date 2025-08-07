import { useState } from 'react'
import './CreatePost.css'
import { supabase } from '../client'


const CreatePost = () => {

    const [post, setPost] = useState({ title: "", content: "", image_url: "",repost_id:"" });
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;
        setPost((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const createPost = async (event) => {
        event.preventDefault();
        setError("");
        try {
            const { data, error } = await supabase
                .from("IceBreaker")
                .insert({
                    title: post.title,
                    content: post.content,
                    image_url: post.image_url,
                    repost_id: post.repost_id ? Number(post.repost_id) : null,
            });

            if (error) {
                console.error("❌ Supabase Insert Error:", error);
                setError(`Insert failed: ${error.message}`);
            } else {
            console.log("✅ Insert success:", data);
            window.location = "/new";
            }
        } catch (err) {
            console.error("❌ Unexpected JS Error:", err);
            setError("Unexpected error occurred.");
        }
        };



    return (
        <div className="form-container">
            <h1>Create a New Post</h1>
            <p>Fill out the form below to submit a new post.</p>
            <p>To find your post's stats, click on your post's title in the posts gallery.</p>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={createPost}>
                <div className="input-grid">
                    <div className="input-card">
                        <label htmlFor="title">Title:</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={post.title}
                            onChange={handleChange}
                            placeholder='e.g. Job Search Strategies,etc.'
                            required
                        />
                    </div>
                    <div className="input-card">
                        <label htmlFor="content">Content:</label>
                        <textarea
                            id="content"
                            name="content"
                            value={post.content}
                            onChange={handleChange}
                            placeholder='e.g. Tip #1: Networking ,etc.'
                            required
                        />
                    </div>
                    <div className="input-card">
                        <label htmlFor="image_url">Image URL:</label>
                        <input
                            type="text"
                            id="image_url"
                            name="image_url"
                            value={post.image_url}
                            onChange={handleChange}
                            placeholder='Paste your image url here.'
                        />
                    </div>
                    <div className="input-card">
                        <label htmlFor="repost_id">Repost ID:</label>
                        <input
                            type="number"
                            id="repost_id"
                            name="repost_id"
                            value={post.repost_id}
                            onChange={handleChange}
                            placeholder="Optional: reference another post"
                        />
                    </div>

                </div>
                <button className='submit-button' type="submit">Create Post</button>
            </form>
        </div>
    );
}

export default CreatePost