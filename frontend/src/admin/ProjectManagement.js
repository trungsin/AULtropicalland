import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProjectManagement = () => {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({ name: '', description: '', imageUrl: '', category: '' });
  const [editingProject, setEditingProject] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    axios.get('http://localhost:5000/projects')
      .then(response => {
        setProjects(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
  };

  const addProject = () => {
    axios.post('http://localhost:5000/projects/add', newProject)
      .then(res => {
        console.log(res.data)
        fetchProjects();
      });
  };

  const deleteProject = (id) => {
    axios.delete(`http://localhost:5000/projects/${id}`)
      .then(res => {
        console.log(res.data)
        fetchProjects();
      });
  };

  const updateProject = (id) => {
    axios.post(`http://localhost:5000/projects/update/${id}`, editingProject)
      .then(res => {
        console.log(res.data)
        fetchProjects();
        setEditingProject(null);
      });
  };

  return (
    <div>
      <h1>Quản lý dự án</h1>
      <h2>Thêm dự án mới</h2>
      <input type="text" placeholder="Tên" onChange={(e) => setNewProject({ ...newProject, name: e.target.value })} />
      <input type="text" placeholder="Mô tả" onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} />
      <input type="text" placeholder="URL hình ảnh" onChange={(e) => setNewProject({ ...newProject, imageUrl: e.target.value })} />
      <input type="text" placeholder="Danh mục" onChange={(e) => setNewProject({ ...newProject, category: e.target.value })} />
      <button onClick={addProject}>Thêm dự án</button>
      <h2>Danh sách dự án</h2>
      {projects.map(project => (
        <div key={project._id}>
          {editingProject && editingProject._id === project._id ? (
            <div>
              <input type="text" defaultValue={project.name} onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })} />
              <input type="text" defaultValue={project.description} onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })} />
              <input type="text" defaultValue={project.imageUrl} onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })} />
              <input type="text" defaultValue={project.category} onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })} />
              <button onClick={() => updateProject(project._id)}>Lưu</button>
            </div>
          ) : (
            <div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <button onClick={() => setEditingProject(project)}>Sửa</button>
              <button onClick={() => deleteProject(project._id)}>Xóa</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProjectManagement;
