export const Sidebar = () => {
  return (
    <div className='m-3 position-fixed'>
        <div className="d-flex flex-column gap-3">
            <img className='logo_text' src="src/assets/text.png" alt="instagram" />

            <div className='txt-primary side'><i className="bi bi-house me-3"></i>Home</div>
            <div className='txt-primary side'><i className="bi bi-play-btn me-3"></i>Reels</div>
            <div className='txt-primary side'><i className="bi bi-send me-3"></i>Messages</div>
            <div className='txt-primary side'><i className="bi bi-search me-3"></i>Search</div>
            <div className='txt-primary side'><i className="bi bi-compass me-3"></i>Explore</div>
            <div className='txt-primary side'><i className="bi bi-heart me-3"></i>Notifications</div>
            <div className='txt-primary side'><i className="bi bi-plus me-3"></i>Create</div>
            <div className='txt-primary side'><i className="bi bi-people me-3"></i>Profile</div>
        </div>
        <div className=" d-flex flex-column gap-3 mb-3">
            <div className='txt-primary side'><i className="bi bi-list me-3"></i>More</div>
            <div className='txt-primary side'><i className="bi bi-threads me-3"></i>Meta</div>
            
        </div>
        
    </div>
  )
}
