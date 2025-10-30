import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ServiceManagement = () => {
  const [services, setServices] = useState([]);
  const [newService, setNewService] = useState({ name: '', description: '' });
  const [editingService, setEditingService] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = () => {
    axios.get('http://localhost:5000/services')
      .then(response => {
        setServices(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
  };

  const addService = () => {
    axios.post('http://localhost:5000/services/add', newService)
      .then(res => {
        console.log(res.data)
        fetchServices();
      });
  };

  const deleteService = (id) => {
    axios.delete(`http://localhost:5000/services/${id}`)
      .then(res => {
        console.log(res.data)
        fetchServices();
      });
  };

  const updateService = (id) => {
    axios.post(`http://localhost:5000/services/update/${id}`, editingService)
      .then(res => {
        console.log(res.data)
        fetchServices();
        setEditingService(null);
      });
  };

  return (
    <div>
      <h1>Quản lý dịch vụ</h1>
      <h2>Thêm dịch vụ mới</h2>
      <input type="text" placeholder="Tên" onChange={(e) => setNewService({ ...newService, name: e.target.value })} />
      <input type="text" placeholder="Mô tả" onChange={(e) => setNewService({ ...newService, description: e.target.value })} />
      <button onClick={addService}>Thêm dịch vụ</button>
      <h2>Danh sách dịch vụ</h2>
      {services.map(service => (
        <div key={service._id}>
          {editingService && editingService._id === service._id ? (
            <div>
              <input type="text" defaultValue={service.name} onChange={(e) => setEditingService({ ...editingService, name: e.target.value })} />
              <input type="text" defaultValue={service.description} onChange={(e) => setEditingService({ ...editingService, description: e.target.value })} />
              <button onClick={() => updateService(service._id)}>Lưu</button>
            </div>
          ) : (
            <div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <button onClick={() => setEditingService(service)}>Sửa</button>
              <button onClick={() => deleteService(service._id)}>Xóa</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ServiceManagement;
