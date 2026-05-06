import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

function Customers({ apiBaseUrl }) {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [formData, setFormData] = useState({ Name: '', Email: '', Phone: '', Address: '', License_Number: '', Password: 'password123' });
  const [alert, setAlert] = useState({ show: false, message: '' });
  const [imageFile, setImageFile] = useState(null);

  const fetchCustomers = useCallback(async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}/customers`);
      if (res.data.success) setCustomers(res.data.data.filter(c => c.Role !== 'admin'));
    } catch { showAlert('❌ Failed to load customers'); }
  }, [apiBaseUrl]);

  useEffect(() => { fetchCustomers(); }, [fetchCustomers]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let profileImage = null;
      if (imageFile) {
        const fd = new FormData();
        fd.append('image', imageFile);
        const uploadRes = await axios.post(`${apiBaseUrl}/upload`, fd);
        if (uploadRes.data.success) profileImage = uploadRes.data.data.path;
      }
      const res = await axios.post(`${apiBaseUrl}/customers`, { ...formData, Profile_Image: profileImage });
      if (res.data.success) {
        showAlert('✅ Customer registered!');
        setSelectedCustomer(res.data.data);
        setFormData({ Name: '', Email: '', Phone: '', Address: '', License_Number: '', Password: 'password123' });
        setImageFile(null);
        fetchCustomers();
      }
    } catch (err) { showAlert('❌ ' + (err.response?.data?.message || 'Failed')); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try {
      const res = await axios.delete(`${apiBaseUrl}/customers/${id}`);
      if (res.data.success) { showAlert('✅ Customer removed'); fetchCustomers(); }
    } catch { showAlert('❌ Failed to delete'); }
  };

  const showAlert = (msg) => {
    setAlert({ show: true, message: msg });
    setTimeout(() => setAlert({ show: false, message: '' }), 3000);
  };

  return (
    <div>
      {alert.show && (<div className="alert-modal show"><div className="modal-content"><p>{alert.message}</p></div></div>)}

      {/* Customer Profile Modal */}
      {selectedCustomer && (
        <div className="detail-modal-overlay" onClick={() => setSelectedCustomer(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>👤 Customer Profile</h3>
              <button className="modal-close" onClick={() => setSelectedCustomer(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="profile-avatar">
                {selectedCustomer.Profile_Image
                  ? <img src={`http://localhost:5000${selectedCustomer.Profile_Image}`} alt="avatar" />
                  : selectedCustomer.Name?.[0] || '?'}
              </div>
              <div className="detail-row"><span className="detail-label">Name</span><span className="detail-value">{selectedCustomer.Name}</span></div>
              <div className="detail-row"><span className="detail-label">Email</span><span className="detail-value">{selectedCustomer.Email}</span></div>
              <div className="detail-row"><span className="detail-label">Phone</span><span className="detail-value">{selectedCustomer.Phone || 'N/A'}</span></div>
              <div className="detail-row"><span className="detail-label">Address</span><span className="detail-value">{selectedCustomer.Address || 'N/A'}</span></div>
              <div className="detail-row"><span className="detail-label">License</span><span className="detail-value">{selectedCustomer.License_Number || 'Not provided'}</span></div>
              <div className="detail-row"><span className="detail-label">ID</span><span className="detail-value">#{selectedCustomer.Customer_ID}</span></div>
            </div>
          </div>
        </div>
      )}

      <div className="section-card">
        <h3>➕ Register New Customer</h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <input type="text" placeholder="Full Name" value={formData.Name} onChange={e => setFormData(p => ({...p, Name: e.target.value}))} required />
          <input type="email" placeholder="Email Address" value={formData.Email} onChange={e => setFormData(p => ({...p, Email: e.target.value}))} required />
          <input type="tel" placeholder="Phone Number" value={formData.Phone} onChange={e => setFormData(p => ({...p, Phone: e.target.value}))} />
          <input type="text" placeholder="Address" value={formData.Address} onChange={e => setFormData(p => ({...p, Address: e.target.value}))} />
          <input type="text" placeholder="Driving License Number" value={formData.License_Number} onChange={e => setFormData(p => ({...p, License_Number: e.target.value}))} />
          <input type="password" placeholder="Password" value={formData.Password} onChange={e => setFormData(p => ({...p, Password: e.target.value}))} />
          <div>
            <label style={{color:'#8a8a9a',fontSize:'0.9em',marginBottom:6,padding:0}}>Profile Photo</label>
            <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} />
          </div>
          <button type="submit" className="btn btn-primary">Register Customer</button>
        </form>
      </div>

      <div className="section-card">
        <h3>📊 Customer Registry</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>License</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr><td colSpan="6" style={{textAlign:'center',padding:20,color:'#555'}}>No customers found</td></tr>
              ) : customers.map(c => (
                <tr key={c.Customer_ID}>
                  <td>#{c.Customer_ID}</td>
                  <td><strong>{c.Name}</strong></td>
                  <td>{c.Email}</td>
                  <td>{c.Phone || 'N/A'}</td>
                  <td>{c.License_Number || '-'}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-view" onClick={() => setSelectedCustomer(c)}>View</button>
                      <button className="action-btn delete-btn" onClick={() => handleDelete(c.Customer_ID)}>Delete</button>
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

export default Customers;
