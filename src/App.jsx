
import './App.css'
import Feed from './components/Feed'
import Suggestion from './components/Sggestion'
import { Sidebar } from './components/sidebar'

function App() {
  

  return (
    <div className= 'd-flex vh-100'>

      <div className='col-md-2 d-none d-md-block vh-100 position-sticky top-0'><Sidebar/></div>

      <div className='col-md-6 col-12'><Feed/></div>

      <div className='col-md-4 d-none d-md-block vh-100 position-sticky top-0'><Suggestion/></div>

    </div>
  )
}

export default App
