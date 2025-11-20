import logo from './logo.svg';
import './App.css';
import Info from './pages/Info';
import HomePage from './pages/HomePage';
import Landmark from './pages/LandmarkPage';
import MoreLandmark from './pages/MoreLandmark';
import Photos from './pages/Photos';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/info" element={<Info />} />
        <Route path="/landmark" element={<Landmark />} />
        <Route path="/more-landmark" element={<MoreLandmark />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/photos/:imageIdToView" element={<Photos />} />
      </Routes>
    </div>
  );
}

export default App;
