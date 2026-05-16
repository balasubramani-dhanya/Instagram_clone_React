import { useState, useEffect } from "react";

function Post() {

    const [posts, setPosts] = useState([]);
    const [users, setUsers] = useState([]);
    const [newCaption, setNewCaption] = useState("");

    // fetch posts
    const getPost = async () => {
        const res = await fetch("http://localhost:3001/posts");
        const data = await res.json();
        setPosts(data);
    }

    // fetch users
    const getUsers = async () => {
        const res = await fetch("http://localhost:3001/users");
        const data = await res.json();
        setUsers(data);
    }

    useEffect(() => {
      getPost();
      getUsers();
    }, [])

    const addPost = async () => {
        if (!newCaption) return;

        const newPost = {
        username: "angel_devil",
        profilePic: "https://i.pravatar.cc/150?img=1",
        image: `https://picsum.photos/500/${Math.floor(Math.random() * 400)}`,
        caption: newCaption,
        likes: 0
        };

        await fetch("http://localhost:3001/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newPost)
        });

        setNewCaption("");
        getPost();
    };

    const likePost = async (post) => {

        await fetch(`http://localhost:3001/posts/${post.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                likes: post.liked ? post.likes - 1 : post.likes + 1,
                liked: !post.liked
            })
        });

        getPost();
    }

    return(
        <div className="container">

            <div className="add-post">
                <input
                type="text"
                placeholder="Write caption..."
                value={newCaption}
                onChange={(e) => setNewCaption(e.target.value)}
                />
                <button onClick={addPost}>Post</button>
            </div>

            {posts.map((post) => {

                // find user using userId
                const user = users.find((u) => u.id === post.userId);

                return (
                    <div key={post.id} className="card">

                        <div className="card-header">

                            <img
                                src={user?.profilePic || post.profilePic}
                                alt="dp"
                                width="40"
                                height="40"
                                style={{ borderRadius: "50%" }}
                            />

                            <span>
                                {user?.username || post.username}
                            </span>

                        </div>

                        <div className="card-body">

                            <img
                                src={post.imageUrl || post.image}
                                alt="post"
                                style={{ width: "100%", borderRadius: "10px" }}
                            />

                            <p>
                                <strong>
                                    {user?.username || post.username}
                                </strong>{" "}
                                {post.caption}
                            </p>

                            <div className="post-actions">

                                <div className="left-actions">

                                    <button
                                        className="icon-btn"
                                        onClick={() => likePost(post)}
                                    >
                                        <i
                                            className={`bi ${
                                                post.liked ? "bi-heart-fill liked" : "bi-heart"
                                            }`}
                                        >
                                        </i>

                                        <span>{post.likes}</span>
                                    </button>

                                    <button className="icon-btn">
                                        <i className="bi bi-chat"></i>
                                    </button>

                                    <button className="icon-btn">
                                        <i className="bi bi-send"></i>
                                    </button>

                                </div>

                                <button className="icon-btn">
                                    <i className="bi bi-bookmark"></i>
                                </button>

                            </div>

                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Post;