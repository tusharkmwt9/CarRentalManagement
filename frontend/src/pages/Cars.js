import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

function Cars({ apiBaseUrl, isAdmin, user }) {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [rentalModal, setRentalModal] = useState(null);
  const [rentalDates, setRentalDates] = useState({ Start_Date: '', End_Date: '' });
  const [formData, setFormData] = useState({
    Model: '', Make: '', Year: '', Availability: true, Daily_Rate: '',
    Image_URL: '', Description: '', Category: 'Standard', Horsepower: '', Fuel_Type: 'Gasoline', Transmission: 'Automatic'
  });
  const [alert, setAlert] = useState({ show: false, message: '' });

  const fetchCars = useCallback(async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/cars`);
      if (res.data.success) setCars(res.data.data);
    } catch { showAlert('❌ Failed to load cars'); }
  }, [apiBaseUrl]);

  useEffect(() => { fetchCars(); }, [fetchCars]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${apiBaseUrl}/cars`, {
        ...formData, Year: parseInt(formData.Year), Daily_Rate: parseFloat(formData.Daily_Rate),
        Horsepower: formData.Horsepower ? parseInt(formData.Horsepower) : null
      });
      if (res.data.success) {
        showAlert('✅ Vehicle added to fleet!');
        setFormData({ Model: '', Make: '', Year: '', Availability: true, Daily_Rate: '', Image_URL: '', Description: '', Category: 'Standard', Horsepower: '', Fuel_Type: 'Gasoline', Transmission: 'Automatic' });
        setShowForm(false);
        fetchCars();
      }
    } catch { showAlert('❌ Failed to add car'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this vehicle from fleet?')) return;
    try {
      const res = await axios.delete(`${apiBaseUrl}/cars/${id}`);
      if (res.data.success) { showAlert('✅ Vehicle removed'); fetchCars(); }
    } catch { showAlert('❌ Failed to remove car'); }
  };

  const handleRent = async () => {
    if (!rentalDates.Start_Date || !rentalDates.End_Date) { showAlert('❌ Select both dates'); return; }
    try {
      const res = await axios.post(`${apiBaseUrl}/reservations`, {
        Customer_ID: user.Customer_ID, Car_ID: rentalModal.Car_ID,
        Start_Date: rentalDates.Start_Date, End_Date: rentalDates.End_Date
      });
      if (res.data.success) {
        showAlert('✅ Reservation created! Check My Rentals.');
        setRentalModal(null);
        setRentalDates({ Start_Date: '', End_Date: '' });
        fetchCars();
      }
    } catch (err) { showAlert('❌ ' + (err.response?.data?.message || 'Failed')); }
  };

  const showAlert = (message) => {
    setAlert({ show: true, message });
    setTimeout(() => setAlert({ show: false, message: '' }), 3000);
  };

  return (
    <div>
      {alert.show && (<div className="alert-modal show"><div className="modal-content"><p>{alert.message}</p></div></div>)}

      {/* Car Detail Modal */}
      {selectedCar && (
        <div className="detail-modal-overlay" onClick={() => setSelectedCar(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🏎️ Vehicle Profile</h3>
              <button className="modal-close" onClick={() => setSelectedCar(null)}>✕</button>
            </div>
            <div className="modal-body">
              {selectedCar.Image_URL && <img src={selectedCar.Image_URL} alt={selectedCar.Model} style={{width:'100%',borderRadius:8,marginBottom:16,maxHeight:250,objectFit:'cover'}} />}
              <div className="detail-row"><span className="detail-label">Model</span><span className="detail-value">{selectedCar.Model}</span></div>
              <div className="detail-row"><span className="detail-label">Make</span><span className="detail-value">{selectedCar.Make}</span></div>
              <div className="detail-row"><span className="detail-label">Year</span><span className="detail-value">{selectedCar.Year}</span></div>
              <div className="detail-row"><span className="detail-label">Category</span><span className="detail-value">{selectedCar.Category}</span></div>
              <div className="detail-row"><span className="detail-label">Horsepower</span><span className="detail-value">{selectedCar.Horsepower || 'N/A'} HP</span></div>
              <div className="detail-row"><span className="detail-label">Fuel</span><span className="detail-value">{selectedCar.Fuel_Type}</span></div>
              <div className="detail-row"><span className="detail-label">Transmission</span><span className="detail-value">{selectedCar.Transmission}</span></div>
              <div className="detail-row"><span className="detail-label">Daily Rate</span><span className="detail-value" style={{color:'#ff6b00',fontFamily:'Orbitron'}}>${Number(selectedCar.Daily_Rate).toFixed(2)}</span></div>
              <div className="detail-row"><span className="detail-label">Status</span><span className={`status-badge ${selectedCar.Availability ? 'available' : 'unavailable'}`}>{selectedCar.Availability ? 'Available' : 'Rented'}</span></div>
              {selectedCar.Description && <p style={{marginTop:14,color:'#8a8a9a',fontSize:'0.9em',lineHeight:1.6}}>{selectedCar.Description}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Rental Modal */}
      {rentalModal && (
        <div className="detail-modal-overlay" onClick={() => setRentalModal(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📋 Rent {rentalModal.Make} {rentalModal.Model}</h3>
              <button className="modal-close" onClick={() => setRentalModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <p style={{color:'#8a8a9a',marginBottom:16}}>Rate: <strong style={{color:'#ff6b00'}}>${Number(rentalModal.Daily_Rate).toFixed(2)}/day</strong></p>
              <div style={{display:'flex',gap:12,marginBottom:16}}>
                <input type="date" placeholder="Start Date" value={rentalDates.Start_Date} onChange={e => setRentalDates(p => ({...p, Start_Date: e.target.value}))} style={{flex:1}} />
                <input type="date" placeholder="End Date" value={rentalDates.End_Date} onChange={e => setRentalDates(p => ({...p, End_Date: e.target.value}))} style={{flex:1}} />
              </div>
              {rentalDates.Start_Date && rentalDates.End_Date && (
                <p style={{color:'#8a8a9a',marginBottom:16}}>
                  Estimated: <strong style={{color:'#ff6b00'}}>${(Math.ceil((new Date(rentalDates.End_Date) - new Date(rentalDates.Start_Date)) / 86400000) * Number(rentalModal.Daily_Rate)).toFixed(2)}</strong>
                </p>
              )}
              <button className="btn btn-primary" style={{width:'100%'}} onClick={handleRent}>🏁 CONFIRM RESERVATION</button>
            </div>
          </div>
        </div>
      )}

      {/* Admin: Add Car Form */}
      {isAdmin && (
        <div className="section-card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom: showForm ? 20 : 0}}>
            <h3 style={{marginBottom:0,borderBottom:'none',paddingBottom:0}}>🔧 Fleet Management</h3>
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? '✕ Close' : '+ Add Vehicle'}</button>
          </div>
          {showForm && (
            <form onSubmit={handleSubmit} className="form-grid" style={{marginTop:16}}>
              <input type="text" placeholder="Model" value={formData.Model} onChange={e => setFormData(p => ({...p, Model: e.target.value}))} required />
              <input type="text" placeholder="Make (e.g., Ford)" value={formData.Make} onChange={e => setFormData(p => ({...p, Make: e.target.value}))} required />
              <input type="number" placeholder="Year" value={formData.Year} onChange={e => setFormData(p => ({...p, Year: e.target.value}))} required />
              <input type="number" placeholder="Daily Rate ($)" step="0.01" value={formData.Daily_Rate} onChange={e => setFormData(p => ({...p, Daily_Rate: e.target.value}))} required />
              <input type="number" placeholder="Horsepower" value={formData.Horsepower} onChange={e => setFormData(p => ({...p, Horsepower: e.target.value}))} />
              <select value={formData.Category} onChange={e => setFormData(p => ({...p, Category: e.target.value}))}>
                <option value="Standard">Standard</option><option value="Legendary">Legendary</option>
                <option value="Muscle">Muscle</option><option value="Sport">Sport</option>
                <option value="Exotic">Exotic</option><option value="Truck">Truck</option>
              </select>
              <select value={formData.Fuel_Type} onChange={e => setFormData(p => ({...p, Fuel_Type: e.target.value}))}>
                <option value="Gasoline">Gasoline</option><option value="Diesel">Diesel</option><option value="Electric">Electric</option><option value="Hybrid">Hybrid</option><option value="Jet Fuel">Jet Fuel</option>
              </select>
              <select value={formData.Transmission} onChange={e => setFormData(p => ({...p, Transmission: e.target.value}))}>
                <option value="Automatic">Automatic</option><option value="Manual">Manual</option><option value="PDK">PDK</option>
              </select>
              <input type="text" placeholder="Image URL" value={formData.Image_URL} onChange={e => setFormData(p => ({...p, Image_URL: e.target.value}))} style={{gridColumn:'1 / -1'}} />
              <textarea placeholder="Description" rows="2" value={formData.Description} onChange={e => setFormData(p => ({...p, Description: e.target.value}))} style={{gridColumn:'1 / -1'}} />
              <button type="submit" className="btn btn-primary">🔧 Add to Fleet</button>
            </form>
          )}
        </div>
      )}

      {/* Car Grid */}
      <div className="car-grid">
        {cars.map(car => (
          <div className="car-card" key={car.Car_ID}>
            {car.Image_URL ? (
              <img src={car.Image_URL} alt={car.Model} className="car-image" onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
            ) : null}
            <div className="car-image-placeholder" style={car.Image_URL ? {display:'none'} : {}}>🏎️</div>
            <span className={`car-badge ${(car.Category || 'standard').toLowerCase()}`}>{car.Category || 'Standard'}</span>
            <div className="car-info">
              <div className="car-title">{car.Model}</div>
              <div className="car-make">{car.Make} • {car.Year}</div>
              <div className="car-specs">
                {car.Horsepower && <span className="spec-tag">⚡ {car.Horsepower} HP</span>}
                <span className="spec-tag">⛽ {car.Fuel_Type || 'Gas'}</span>
                <span className="spec-tag">🔧 {car.Transmission || 'Auto'}</span>
              </div>
            </div>
            <div className="car-footer">
              <div className="car-price">${Number(car.Daily_Rate).toFixed(2)} <span>/day</span></div>
              <div style={{display:'flex',gap:8}}>
                <button className="btn-view" onClick={() => setSelectedCar(car)}>View</button>
                {!isAdmin && car.Availability ? (
                  <button className="rent-btn" onClick={() => setRentalModal(car)}>Rent</button>
                ) : !isAdmin ? (
                  <button className="rent-btn" disabled>Rented</button>
                ) : null}
                {isAdmin && <button className="action-btn delete-btn" onClick={() => handleDelete(car.Car_ID)}>Remove</button>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cars;
