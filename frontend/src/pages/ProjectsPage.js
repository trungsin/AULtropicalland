import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/projects')
      .then(response => {
        setProjects(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
  }, []);

  const projectsByCategory = projects.reduce((acc, project) => {
    if (!acc[project.category]) {
      acc[project.category] = [];
    }
    acc[project.category].push(project);
    return acc;
  }, {});

  return (
    <div>
      <h1>Dự án</h1>
      {Object.keys(projectsByCategory).map(category => (
        <div key={category}>
          <h2>{category}</h2>
          {projectsByCategory[category].map(project => (
            <div key={project._id}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <img src={project.imageUrl} alt={project.name} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ProjectsPage;
