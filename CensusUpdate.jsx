import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function CensusUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    state: '',
    zip: '',
    numberOfPeople: '',
    year: '',
    censusTaker: '',
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/census/${id}`)
      .then((res) => res.json())
      .then((data) => setFormData(data));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:5000/api/census/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    navigate('/census-list');
  };

  return (
    <div>
      <h1 className="mb-3">Update Census</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-bold">Address</label>
          <input
            type="text"
            name="address"
            className="form-control"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">City</label>
          <input
            type="text"
            name="city"
            className="form-control"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">State</label>
          <input
            type="text"
            name="state"
            className="form-control"
            value={formData.state}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Zip</label>
          <input
            type="text"
            name="zip"
            className="form-control"
            value={formData.zip}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Number of People at Address</label>
          <input
            type="number"
            name="numberOfPeople"
            className="form-control"
            value={formData.numberOfPeople}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Year</label>
          <input
            type="number"
            name="year"
            className="form-control"
            value={formData.year}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Census Taker</label>
          <input
            type="text"
            name="censusTaker"
            className="form-control"
            value={formData.censusTaker}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">
          Save
        </button>
      </form>
    </div>
  );
}
