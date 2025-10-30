import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div>
      <h1>Bảng điều khiển quản trị</h1>
      <ul>
        <li><Link to="/admin/projects">Quản lý dự án</Link></li>
        <li><Link to="/admin/services">Quản lý dịch vụ</Link></li>
        <li><Link to="/admin/certificates">Quản lý chứng chỉ</Link></li>
        <li><Link to="/admin/contents">Quản lý nội dung</Link></li>
      </ul>
    </div>
  );
};

export default AdminDashboard;
