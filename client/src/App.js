import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Dashbord from './Components/Dashbord';
import { Routes, Route } from "react-router-dom";
import Navbaar from './Components/Navbaar';
import Shope from './Components/Shope';
import { getproduct } from './redux/productslice';
import { useEffect, useState } from 'react';
import {useDispatch} from 'react-redux';

function App() {

  const [ping, setping] = useState(false)
const dispatch=useDispatch()
  useEffect(() => {
   dispatch(getproduct())
  }, [ping])
  
  return (
    <div className="App">
      
<Navbaar/>

      <Routes>
        <Route path="/" element={ <Shope  ping={ping} setping={setping}/> } />
        <Route path="dashbord" element={ <Dashbord/> } />
        
      </Routes>
    </div>
  );
}

export default App;
