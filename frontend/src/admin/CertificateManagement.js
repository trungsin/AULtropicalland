import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CertificateManagement = () => {
  const [certificates, setCertificates] = useState([]);
  const [newCertificate, setNewCertificate] = useState({ name: '', description: '', imageUrl: '' });
  const [editingCertificate, setEditingCertificate] = useState(null);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = () => {
    axios.get('http://localhost:5000/certificates')
      .then(response => {
        setCertificates(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
  };

  const addCertificate = () => {
    axios.post('http://localhost:5000/certificates/add', newCertificate)
      .then(res => {
        console.log(res.data)
        fetchCertificates();
      });
  };

  const deleteCertificate = (id) => {
    axios.delete(`http://localhost:5000/certificates/${id}`)
      .then(res => {
        console.log(res.data)
        fetchCertificates();
      });
  };

  const updateCertificate = (id) => {
    axios.post(`http://localhost:5000/certificates/update/${id}`, editingCertificate)
      .then(res => {
        console.log(res.data)
        fetchCertificates();
        setEditingCertificate(null);
      });
  };

  return (
    <div>
      <h1>Quản lý chứng chỉ</h1>
      <h2>Thêm chứng chỉ mới</h2>
      <input type="text" placeholder="Tên" onChange={(e) => setNewCertificate({ ...newCertificate, name: e.target.value })} />
      <input type="text" placeholder="Mô tả" onChange={(e) => setNewCertificate({ ...newCertificate, description: e.target.value })} />
      <input type="text" placeholder="URL hình ảnh" onChange={(e) => setNewCertificate({ ...newCertificate, imageUrl: e.target.value })} />
      <button onClick={addCertificate}>Thêm chứng chỉ</button>
      <h2>Danh sách chứng chỉ</h2>
      {certificates.map(certificate => (
        <div key={certificate._id}>
          {editingCertificate && editingCertificate._id === certificate._id ? (
            <div>
              <input type="text" defaultValue={certificate.name} onChange={(e) => setEditingCertificate({ ...editingCertificate, name: e.target.value })} />
              <input type="text" defaultValue={certificate.description} onChange={(e) => setEditingCertificate({ ...editingCertificate, description: e.target.value })} />
              <input type="text" defaultValue={certificate.imageUrl} onChange={(e) => setEditingCertificate({ ...editingCertificate, imageUrl: e.target.value })} />
              <button onClick={() => updateCertificate(certificate._id)}>Lưu</button>
            </div>
          ) : (
            <div>
              <h3>{certificate.name}</h3>
              <p>{certificate.description}</p>
              <button onClick={() => setEditingCertificate(certificate)}>Sửa</button>
              <button onClick={() => deleteCertificate(certificate._id)}>Xóa</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CertificateManagement;
