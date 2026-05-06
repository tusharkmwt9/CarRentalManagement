import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

function Invoices({ apiBaseUrl }) {
  const [invoices, setInvoices] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [formData, setFormData] = useState({ Payment_ID: '', Invoice_Date: '', Total_Amount: '', Details: '' });
  const [alert, setAlert] = useState({ show: false, message: '' });

  const fetchInvoices = useCallback(async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/invoices`);
      if (res.data.success) setInvoices(res.data.data);
    } catch { showAlert('❌ Failed to load invoices'); }
  }, [apiBaseUrl]);

  const fetchPayments = useCallback(async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/payments`);
      if (res.data.success) setPayments(res.data.data);
    } catch {}
  }, [apiBaseUrl]);

  const fetchCustomers = useCallback(async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/customers`);
      if (res.data.success) setCustomers(res.data.data.filter(c => c.Role !== 'admin'));
    } catch {}
  }, [apiBaseUrl]);

  useEffect(() => {
    fetchInvoices();
    fetchPayments();
    fetchCustomers();
    setFormData(p => ({ ...p, Invoice_Date: new Date().toISOString().split('T')[0] }));
  }, [fetchInvoices, fetchPayments, fetchCustomers]);

  const filteredPayments = selectedCustomerId
    ? payments.filter(p => String(p.Customer_ID) === selectedCustomerId)
    : payments;

  const handlePaymentSelect = (e) => {
    const payId = e.target.value;
    setFormData(p => ({ ...p, Payment_ID: payId }));
    const selected = payments.find(pm => String(pm.Payment_ID) === payId);
    if (selected) {
      setFormData(p => ({
        ...p,
        Total_Amount: Number(selected.Amount).toFixed(2),
        Details: `Invoice for ${selected.Customer_Name} - ${selected.Make} ${selected.Model}`
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${apiBaseUrl}/invoices`, {
        ...formData, Total_Amount: parseFloat(formData.Total_Amount)
      });
      if (res.data.success) {
        showAlert('✅ Invoice generated!');
        setFormData({ Payment_ID: '', Invoice_Date: new Date().toISOString().split('T')[0], Total_Amount: '', Details: '' });
        setSelectedCustomerId('');
        fetchInvoices();
      }
    } catch (err) { showAlert('❌ ' + (err.response?.data?.message || 'Failed')); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this invoice?')) return;
    try {
      const res = await axios.delete(`${apiBaseUrl}/invoices/${id}`);
      if (res.data.success) { showAlert('✅ Invoice deleted'); fetchInvoices(); }
    } catch { showAlert('❌ Failed'); }
  };

  const showAlert = (msg) => {
    setAlert({ show: true, message: msg });
    setTimeout(() => setAlert({ show: false, message: '' }), 3000);
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  const filteredInvoices = selectedCustomerId
    ? invoices.filter(i => String(i.Customer_ID) === selectedCustomerId)
    : invoices;

  return (
    <div>
      {alert.show && (<div className="alert-modal show"><div className="modal-content"><p>{alert.message}</p></div></div>)}

      {selectedInvoice && (
        <div className="detail-modal-overlay" onClick={() => setSelectedInvoice(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📄 Invoice #{selectedInvoice.Invoice_ID}</h3>
              <button className="modal-close" onClick={() => setSelectedInvoice(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{textAlign:'center',marginBottom:20,padding:16,background:'rgba(255,107,0,0.05)',borderRadius:8}}>
                <p style={{fontFamily:'Orbitron',fontSize:'0.8em',color:'#ff6b00',letterSpacing:2}}>SANWARIYA RENTALS INVOICE</p>
                <p style={{fontFamily:'Orbitron',fontSize:'2em',color:'#e8e8e8',margin:'8px 0'}}>${Number(selectedInvoice.Total_Amount).toFixed(2)}</p>
              </div>
              <div className="detail-row"><span className="detail-label">Invoice ID</span><span className="detail-value">#{selectedInvoice.Invoice_ID}</span></div>
              <div className="detail-row"><span className="detail-label">Customer</span><span className="detail-value">{selectedInvoice.Customer_Name}</span></div>
              <div className="detail-row"><span className="detail-label">Vehicle</span><span className="detail-value">{selectedInvoice.Make} {selectedInvoice.Model}</span></div>
              <div className="detail-row"><span className="detail-label">Invoice Date</span><span className="detail-value">{formatDate(selectedInvoice.Invoice_Date)}</span></div>
              <div className="detail-row"><span className="detail-label">Payment Method</span><span className="detail-value">{selectedInvoice.Payment_Method}</span></div>
              <div className="detail-row"><span className="detail-label">Payment Status</span><span className={`status-badge ${selectedInvoice.Payment_Status.toLowerCase()}`}>{selectedInvoice.Payment_Status}</span></div>
              {selectedInvoice.Details && (
                <p style={{marginTop:14,color:'#8a8a9a',fontSize:'0.9em',lineHeight:1.6,fontStyle:'italic'}}>{selectedInvoice.Details}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="section-card">
        <h3>📝 Generate Invoice</h3>
        <div className="form-grid">
          <div>
            <label style={{color:'#8a8a9a',fontSize:'0.85em',padding:'0 0 6px 0'}}>Filter by Customer</label>
            <select value={selectedCustomerId} onChange={e => { setSelectedCustomerId(e.target.value); setFormData(p => ({...p, Payment_ID: ''})); }}>
              <option value="">All Customers</option>
              {customers.map(c => (
                <option key={c.Customer_ID} value={c.Customer_ID}>{c.Name} ({c.Email})</option>
              ))}
            </select>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="form-grid" style={{marginTop:12}}>
          <select value={formData.Payment_ID} onChange={handlePaymentSelect} required>
            <option value="">Select Payment</option>
            {filteredPayments.map(p => (
              <option key={p.Payment_ID} value={p.Payment_ID}>
                #{p.Payment_ID} - {p.Customer_Name} - ${Number(p.Amount).toFixed(2)}
              </option>
            ))}
          </select>
          <input type="date" value={formData.Invoice_Date} onChange={e => setFormData(p => ({...p, Invoice_Date: e.target.value}))} required />
          <input type="number" placeholder="Total Amount ($)" step="0.01" value={formData.Total_Amount} onChange={e => setFormData(p => ({...p, Total_Amount: e.target.value}))} required />
          <textarea placeholder="Invoice Details" rows="2" value={formData.Details} onChange={e => setFormData(p => ({...p, Details: e.target.value}))} style={{gridColumn:'1 / -1'}} />
          <button type="submit" className="btn btn-primary">📄 Generate Invoice</button>
        </form>
      </div>

      <div className="section-card">
        <h3>📄 Invoice Records</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>ID</th><th>Customer</th><th>Vehicle</th><th>Amount</th><th>Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filteredInvoices.length === 0 ? (
                <tr><td colSpan="7" style={{textAlign:'center',padding:20,color:'#555'}}>No invoices found</td></tr>
              ) : filteredInvoices.map(inv => (
                <tr key={inv.Invoice_ID}>
                  <td>#{inv.Invoice_ID}</td>
                  <td><strong>{inv.Customer_Name}</strong></td>
                  <td>{inv.Make} {inv.Model}</td>
                  <td style={{color:'#ff6b00',fontWeight:700}}>${Number(inv.Total_Amount).toFixed(2)}</td>
                  <td>{formatDate(inv.Invoice_Date)}</td>
                  <td><span className={`status-badge ${inv.Payment_Status.toLowerCase()}`}>{inv.Payment_Status}</span></td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-view" onClick={() => setSelectedInvoice(inv)}>View</button>
                      <button className="action-btn delete-btn" onClick={() => handleDelete(inv.Invoice_ID)}>Delete</button>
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

export default Invoices;
