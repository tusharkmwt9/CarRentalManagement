import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

function Payments({ apiBaseUrl, isAdmin, user }) {
  const [payments, setPayments] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [formData, setFormData] = useState({ Reservation_ID: '', Amount: '', Payment_Date: '', Payment_Method: 'Credit Card' });
  const [alert, setAlert] = useState({ show: false, message: '' });

  const fetchPayments = useCallback(async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/payments`);
      if (res.data.success) {
        const data = res.data.data;
        setPayments(isAdmin ? data : data.filter(p => p.Customer_ID === user?.Customer_ID));
      }
    } catch { showAlert('❌ Failed to load payments'); }
  }, [apiBaseUrl, isAdmin, user]);

  const fetchReservations = useCallback(async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/reservations`);
      if (res.data.success) {
        const data = res.data.data;
        setReservations(isAdmin ? data : data.filter(r => r.Customer_ID === user?.Customer_ID));
      }
    } catch {}
  }, [apiBaseUrl, isAdmin, user]);

  useEffect(() => {
    fetchPayments();
    fetchReservations();
    setFormData(p => ({ ...p, Payment_Date: new Date().toISOString().split('T')[0] }));
  }, [fetchPayments, fetchReservations]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${apiBaseUrl}/payments`, { ...formData, Amount: parseFloat(formData.Amount), Status: 'COMPLETED' });
      if (res.data.success) {
        showAlert('✅ Payment recorded!');
        setSelectedPayment(res.data.data);
        setFormData({ Reservation_ID: '', Amount: '', Payment_Date: new Date().toISOString().split('T')[0], Payment_Method: 'Credit Card' });
        fetchPayments();
      }
    } catch (err) { showAlert('❌ ' + (err.response?.data?.message || 'Failed')); }
  };

  const handleReservationSelect = (e) => {
    const resId = e.target.value;
    setFormData(p => ({ ...p, Reservation_ID: resId }));
    const selected = reservations.find(r => String(r.Reservation_ID) === resId);
    if (selected) setFormData(p => ({ ...p, Amount: Number(selected.Estimated_Cost).toFixed(2) }));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this payment?')) return;
    try {
      const res = await axios.delete(`${apiBaseUrl}/payments/${id}`);
      if (res.data.success) { showAlert('✅ Payment deleted'); fetchPayments(); }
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

      {selectedPayment && (
        <div className="detail-modal-overlay" onClick={() => setSelectedPayment(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>💰 Payment Receipt</h3>
              <button className="modal-close" onClick={() => setSelectedPayment(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{textAlign:'center',marginBottom:16}}>
                <div style={{fontSize:'3em',marginBottom:8}}>✅</div>
                <p style={{color:'#00e676',fontFamily:'Orbitron',fontSize:'1.1em'}}>PAYMENT SUCCESSFUL</p>
              </div>
              <div className="detail-row"><span className="detail-label">Payment ID</span><span className="detail-value">#{selectedPayment.Payment_ID}</span></div>
              <div className="detail-row"><span className="detail-label">Amount</span><span className="detail-value" style={{color:'#ff6b00',fontFamily:'Orbitron'}}>${Number(selectedPayment.Amount).toFixed(2)}</span></div>
              <div className="detail-row"><span className="detail-label">Reservation</span><span className="detail-value">#{selectedPayment.Reservation_ID}</span></div>
            </div>
          </div>
        </div>
      )}

      <div className="section-card">
        <h3>💳 {isAdmin ? 'Record Payment' : 'Make Payment'}</h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <select value={formData.Reservation_ID} onChange={handleReservationSelect} required>
            <option value="">Select Reservation</option>
            {reservations.map(r => (
              <option key={r.Reservation_ID} value={r.Reservation_ID}>
                #{r.Reservation_ID} - {r.Customer_Name} - {r.Make} {r.Model} (${Number(r.Estimated_Cost).toFixed(2)})
              </option>
            ))}
          </select>
          <input type="number" placeholder="Amount ($)" step="0.01" value={formData.Amount} onChange={e => setFormData(p => ({...p, Amount: e.target.value}))} required />
          <input type="date" value={formData.Payment_Date} onChange={e => setFormData(p => ({...p, Payment_Date: e.target.value}))} required />
          <select value={formData.Payment_Method} onChange={e => setFormData(p => ({...p, Payment_Method: e.target.value}))}>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cash">Cash</option>
            <option value="Crypto">Crypto</option>
          </select>
          <button type="submit" className="btn btn-primary">💰 Process Payment</button>
        </form>
      </div>

      <div className="section-card">
        <h3>💰 Payment History</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>ID</th><th>Customer</th><th>Vehicle</th><th>Amount</th><th>Date</th><th>Method</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr><td colSpan="8" style={{textAlign:'center',padding:20,color:'#555'}}>No payments found</td></tr>
              ) : payments.map(p => (
                <tr key={p.Payment_ID}>
                  <td>#{p.Payment_ID}</td>
                  <td><strong>{p.Customer_Name}</strong></td>
                  <td>{p.Make} {p.Model}</td>
                  <td style={{color:'#ff6b00',fontWeight:700}}>${Number(p.Amount).toFixed(2)}</td>
                  <td>{formatDate(p.Payment_Date)}</td>
                  <td>{p.Payment_Method}</td>
                  <td><span className={`status-badge ${p.Status.toLowerCase()}`}>{p.Status}</span></td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-view" onClick={() => setSelectedPayment(p)}>View</button>
                      {isAdmin && <button className="action-btn delete-btn" onClick={() => handleDelete(p.Payment_ID)}>Delete</button>}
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

export default Payments;
