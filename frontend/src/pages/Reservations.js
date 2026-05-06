import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

function Reservations({ apiBaseUrl, isAdmin, user }) {
  const [reservations, setReservations] = useState([]);
  const [selectedRes, setSelectedRes] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '' });

  const fetchReservations = useCallback(async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/reservations`);
      if (res.data.success) {
        const data = res.data.data;
        setReservations(isAdmin ? data : data.filter(r => r.Customer_ID === user?.Customer_ID));
      }
    } catch { showAlert('❌ Failed to load reservations'); }
  }, [apiBaseUrl, isAdmin, user]);

  useEffect(() => { fetchReservations(); }, [fetchReservations]);

  const handleDelete = async (id) => {
    if (!window.confirm('Cancel this reservation?')) return;
    try {
      const res = await axios.delete(`${apiBaseUrl}/reservations/${id}`);
      if (res.data.success) { showAlert('✅ Reservation cancelled'); fetchReservations(); }
    } catch { showAlert('❌ Failed'); }
  };

  const showAlert = (msg) => {
    setAlert({ show: true, message: msg });
    setTimeout(() => setAlert({ show: false, message: '' }), 3000);
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div>
      {alert.show && (<div className="alert-modal show"><div className="modal-content"><p>{alert.message}</p></div></div>)}

      {selectedRes && (
        <div className="detail-modal-overlay" onClick={() => setSelectedRes(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📋 Reservation #{selectedRes.Reservation_ID}</h3>
              <button className="modal-close" onClick={() => setSelectedRes(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="detail-row"><span className="detail-label">Customer</span><span className="detail-value">{selectedRes.Customer_Name}</span></div>
              <div className="detail-row"><span className="detail-label">Vehicle</span><span className="detail-value">{selectedRes.Make} {selectedRes.Model}</span></div>
              <div className="detail-row"><span className="detail-label">Year</span><span className="detail-value">{selectedRes.Year}</span></div>
              <div className="detail-row"><span className="detail-label">Pickup</span><span className="detail-value">{formatDate(selectedRes.Start_Date)}</span></div>
              <div className="detail-row"><span className="detail-label">Return</span><span className="detail-value">{formatDate(selectedRes.End_Date)}</span></div>
              <div className="detail-row"><span className="detail-label">Duration</span><span className="detail-value">{selectedRes.Days_Rented} days</span></div>
              <div className="detail-row"><span className="detail-label">Total Cost</span><span className="detail-value" style={{color:'#ff6b00',fontFamily:'Orbitron'}}>${Number(selectedRes.Estimated_Cost).toFixed(2)}</span></div>
              <div className="detail-row"><span className="detail-label">Status</span><span className={`status-badge ${selectedRes.Status.toLowerCase()}`}>{selectedRes.Status}</span></div>
            </div>
          </div>
        </div>
      )}

      <div className="section-card">
        <h3>{isAdmin ? '📋 All Reservations' : '📋 My Rental History'}</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>{isAdmin && <th>Customer</th>}<th>Vehicle</th><th>Pickup</th><th>Return</th><th>Days</th><th>Cost</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.length === 0 ? (
                <tr><td colSpan={isAdmin ? 9 : 8} style={{textAlign:'center',padding:20,color:'#555'}}>No reservations found</td></tr>
              ) : reservations.map(r => (
                <tr key={r.Reservation_ID}>
                  <td>#{r.Reservation_ID}</td>
                  {isAdmin && <td><strong>{r.Customer_Name}</strong></td>}
                  <td>{r.Make} {r.Model}</td>
                  <td>{formatDate(r.Start_Date)}</td>
                  <td>{formatDate(r.End_Date)}</td>
                  <td>{r.Days_Rented}</td>
                  <td style={{color:'#ff6b00',fontWeight:700}}>${Number(r.Estimated_Cost).toFixed(2)}</td>
                  <td><span className={`status-badge ${r.Status.toLowerCase()}`}>{r.Status}</span></td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-view" onClick={() => setSelectedRes(r)}>View</button>
                      <button className="action-btn delete-btn" onClick={() => handleDelete(r.Reservation_ID)}>Cancel</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reservations;
