import { useEffect, useState } from "react";

function Story() {
  const [stories, setStories] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);

  const getStories = async () => {
    const res = await fetch("http://localhost:3001/stories");
    const data = await res.json();
    setStories(data);
  };

  const getUsers = async () => {
    const res = await fetch("http://localhost:3001/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    getStories();
    getUsers();
  }, []);

  const getUser = (userId) => {
    return users.find((user) => user.id === userId);
  };

  return (
    <>
      <div className="story-bar d-flex gap-3 p-4 overflow-auto rounded ">
        {stories.map((story) => {
          const user = getUser(story.userId);
          if (!user) return null;

          return (
            <div
              key={story.id}
              className="text-center story-item"
              onClick={() => setSelectedStory({ ...story, user })}
            >
              <div className="story-pro">
                <img
                  src={user.profilePic}
                  alt="story"
                  className="story-img"
                />
              </div>
              <small>{user.username}</small>
            </div>
          );
        })}
      </div>

      
      {selectedStory && (
        <div
          className="modal fade show d-block story-modal"
          onClick={() => setSelectedStory(null)}
        >
          <div className="modal-dialog modal-dialog-centered">

            <div className="modal-content bg-dark text-white border-0">
                
              <div className="modal-body text-center">
                <img
                  src={selectedStory.imageUrl}
                  alt="story"
                  className="img-fluid rounded"
                />
                <h5 className="mt-3">
                  {selectedStory.user.username}
                </h5>
              </div>

              <button
                className="btn btn-light close-btn"
                onClick={() => setSelectedStory(null)}
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Story;