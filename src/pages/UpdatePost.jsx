import {useState} from 'react'
import { useParams } from 'react-router-dom'
import './UpdatePost.css'
import { supabase } from '../client'


const UpdatePost = ({data}) => {

    const {id} = useParams()
    const [post, setPost] = useState({id: null, title: "", content: "", image_url: ""})

    const handleChange = (event) => {
        const {name, value} = event.target
        setPost( (prev) => {
            return {
                ...prev,
                [name]:value,
            }
        })
    }

    const updatePost = async (event) => {
        event.preventDefault();
        
        await supabase
            .from('IceBreaker')
            .update({title: post.title, content: post.content , image_url: post.image_url})
            .eq('id', id)

        window.location = '/';
    }

    const deletePost = async (event) => {
        event.preventDefault();
        await supabase
            .from('IceBreaker')
            .delete()
            .eq('id', id)

        window.location = '/update';
    }

    return (
         <div className="form-container">
            <h1>Update Your Post</h1>
            <p>Update your post below.</p>
            
            <div className="input-grid">
                <div className="input-card">
                    <label htmlFor="name">Title:</label> 
                    <input type="text" id="title" name="title" onChange={handleChange} placeholder='e.g. Job Search Strategies,etc.' />
            </div>

            <div className="input-card">
                <label htmlFor="content">Content:</label>
                <input type="text" id="content" name="content" onChange={handleChange} placeholder='e.g. Tip #1: Networking ,etc.' />
            </div>

            <div className="input-card">
                <label htmlFor="description">Description:</label>
                <input type="text" id="image_url" name="image_url" onChange={handleChange} placeholder='Paste your image url here.'/>
            </div>    
        <br/>

        <div className="button-group">
            <input type="submit" value="Submit" onClick={updatePost}/>
            <button className="deleteButton" onClick={deletePost}>Delete</button>
        </div>
    </div>
</div>
        
    )
}

export default UpdatePost



// export default function UpdatePosts() {
//   return <div>Update Posts Page Coming Soon!</div>
// }
