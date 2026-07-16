import './App.css'
import { HashRouter as Router, Routes, Route} from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Photos } from './pages/Photos';
import { Thoughts } from './pages/Thoughts';



function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />}/>
        <Route path="/Photos" element={<Photos />}/>
        <Route path="/Thoughts" element={<Thoughts />}/>
      </Routes>
    </Router>
  )

}

export default App;