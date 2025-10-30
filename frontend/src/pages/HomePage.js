import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HomePage = () => {
  const [letter, setLetter] = useState('');
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/contents/letter')
      .then(response => {
        setLetter(response.data.value);
      })
      .catch((error) => {
        console.log(error);
      })

    axios.get('http://localhost:5000/projects')
      .then(response => {
        setProjects(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
  }, []);

  return (
    <div>
      <h1>Trang chủ</h1>
      <section>
        <h2>Thư ngỏ</h2>
        <p>{letter}</p>
      </section>
      <section>
        <h2>Dự án tiêu biểu</h2>
        {projects.map(project => (
          <div key={project._id}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <img src={project.imageUrl} alt={project.name} />
          </div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;
