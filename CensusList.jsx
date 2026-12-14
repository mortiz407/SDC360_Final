import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function CensusList() {
  const [records, setRecords] = useState([]);

  const fetchRecords = async () => {
    const res = await fetch('http://localhost:5000/api/census');
    const data = await res.json();
    setRecords(data);
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/census/${id}`, { method: 'DELETE' });
    fetchRecords();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Census Records</h2>
        <Link to="/census-create" className="btn btn-success">
          Add New Census
        </Link>
      </div>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Year of the Census</th>
            <th>Census Taker's Name</th>
            <th>Number of People in Household</th>
            <th>Household State</th>
            <th>Household City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec) => (
            <tr key={rec._id}>
              <td>{rec.year}</td>
              <td>{rec.censusTaker}</td>
              <td>{rec.numberOfPeople}</td>
              <td>{rec.state}</td>
              <td>{rec.city}</td>
              <td>
                <Link
                  to={`/census-update/${rec._id}`}
                  className="btn btn-sm btn-primary me-2"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(rec._id)}
                  className="btn btn-sm btn-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
