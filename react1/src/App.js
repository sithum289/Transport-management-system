import { Routes,Route } from 'react-router-dom';
import './App.css';
import Header from './pages/header/Header';
import Main from './pages/main/Main';
import Colombo1 from './pages/colombo/Colombo1';
import Panadura1 from './pages/panadura/Panadura1';
import Panadura2 from './pages/panadura/Panadura2';
import Colombo2 from './pages/colombo/Colombo2';
import Bookings from './pages/bookings/Bookings';
import UpdateColombo1 from './pages/colombo/UpdateColombo1';
import UpdateColombo2 from './pages/colombo/UpdateColombo2';
import UpdatePanadura1 from './pages/panadura/UpdatePanadura1';
import UpdatePanadura2 from './pages/panadura/UpdatePanadura2';
import Update from './pages/update/Update';
import UpdateColombo1Bookings from './pages/colombo/UpdateColombo1Bookings';
import UpdateColombo2Bookings from './pages/colombo/UpdateColombo2Bookings';
import UpdatePanadura1Bookings from './pages/panadura/UpdatePanadura1Bookings';
import UpdatePanadura2Bookings from './pages/panadura/UpdatePanadura2Bookings';

function App() {
  return (
    <>
    <Header />
    <Routes>
      <Route path='/Main' element={<Main />} />
      <Route path='/Colombo1' element={<Colombo1 />} />
      <Route path='/Colombo2' element={<Colombo2 />} />
      <Route path='/Panadura1' element={<Panadura1 />} />
      <Route path='/Panadura2' element={<Panadura2 />} />
      <Route path='/Bookings' element={<Bookings />} />
      <Route path='/Update' element={<Update />} />
      <Route path='/UpdateColombo1Bookings' element={<UpdateColombo1Bookings />} />
      <Route path='/UpdateColombo2Bookings' element={<UpdateColombo2Bookings />} />
      <Route path='/UpdatePanadura1Bookings' element={<UpdatePanadura1Bookings />} />
      <Route path='/UpdatePanadura2Bookings' element={<UpdatePanadura2Bookings />} />
      <Route path='/UpdateColombo1/:id' element={<UpdateColombo1 />} />
      <Route path='/UpdateColombo2/:id' element={<UpdateColombo2 />} />
      <Route path='/UpdatePanadura1/:id' element={<UpdatePanadura1/>} />
      <Route path='/UpdatePanadura2/:id' element={<UpdatePanadura2 />} />
    </Routes>
    </>
  );
}

export default App;
