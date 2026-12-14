import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import CensusList from './components/CensusList';
import CensusCreate from './components/CensusCreate';
import CensusUpdate from './components/CensusUpdate';

export default function App() {
  return (
    <Router>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Navigate to="/census-list" />} />
          <Route path="/census-list" element={<CensusList />} />
          <Route path="/census-create" element={<CensusCreate />} />
          <Route path="/census-update/:id" element={<CensusUpdate />} />
        </Routes>
      </div>
    </Router>
  );
}