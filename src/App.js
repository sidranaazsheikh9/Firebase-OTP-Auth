import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Home from "./Home";
import PhoneAuth from './PhoneAuth';

function App() {
  return (
   <>
   <Router>
    <Routes>
      <Route path="/home" element={<Home/>}></Route>
      <Route path="/" element={<PhoneAuth/>}></Route>
    </Routes>
   </Router>
   </>
  );
}

export default App;
