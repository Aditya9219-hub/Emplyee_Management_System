import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import HeaderComponent from './Component/HeaderComponent';
import ListEmployeeComponenent from './Component/ListEmployeeComponenent';
import FooterComponent from './Component/FooterComponent';
import CreateEmployeeComponent from './Component/CreateEmployeeComponent';
import UpdateEmployeeComponent from './Component/UpdateEmployeeComponent';

function App() {
  return (
    <Router>
      <HeaderComponent />

      <div className="container">
        <Routes>
          <Route path="/" element={<ListEmployeeComponenent />} />
          <Route path="/employees" element={<ListEmployeeComponenent />} />
          <Route path="/add-employee" element={<CreateEmployeeComponent/>} />
          <Route path="/update-employee/:id" element={<UpdateEmployeeComponent/>} />
        </Routes>
      </div>

      <FooterComponent />
    </Router>
  );
}

export default App;