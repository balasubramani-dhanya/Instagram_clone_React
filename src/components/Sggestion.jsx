import { useEffect, useState } from "react";


function Suggestion() {

  const [users, setUsers] = useState([]);

  // fetch users
  const getUsers = async () => {
    try {
      const res = await fetch("http://localhost:3001/users");
      const data = await res.json();
      setUsers(data);
    } 
    catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="suggestion-container position-fixed">

      <h6 className="suggestion-title">
        Suggestions for you
      </h6>

      <div className="suggestion-list">

        {users?.slice(0, 4).map((user) => (

          <div key={user.id} className="suggestion-user">

            {/* Left Side */}
            <div className="suggestion-user-info">

              <img
                src={user.profilePic}
                alt={user.username}
                className="suggestion-avatar"
              />

              <div className="suggestion-user-text">

                <span className="suggestion-username">
                  {user.username}
                </span>

                <small className="suggestion-bio">
                  {user.bio}
                </small>

              </div>

            </div>

            {/* Right Side */}
            <button className="follow-btn">
              Follow
            </button>

          </div>

        ))}

      </div>
    </div>
  );
}

export default Suggestion;