import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './components/Home/Home';
import Foodieland from './components/Foodieland/Foodieland';
import Navbar from './components/Navbar/Navbar';


import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <BrowserRouter>
      
        <Routes>
          <Route exact path='/' element={<Home />} />
          <Route exact path='/foodieland' element={<Foodieland />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
