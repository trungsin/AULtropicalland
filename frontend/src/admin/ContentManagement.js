import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ContentManagement = () => {
  const [contents, setContents] = useState([]);
  const [newContent, setNewContent] = useState({ key: '', value: '' });

  useEffect(() => {
    axios.get('http://localhost:5000/contents')
      .then(response => {
        setContents(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
  }, []);

  const addContent = () => {
    axios.post('http://localhost:5000/contents/add', newContent)
      .then(res => console.log(res.data));
  };

  const updateContent = (key, value) => {
    axios.post(`http://localhost:5000/contents/update/${key}`, { value })
      .then(res => console.log(res.data));
  };

  return (
    <div>
      <h1>Quản lý nội dung</h1>
      <h2>Thêm nội dung mới</h2>
      <input type="text" placeholder="Khóa" onChange={(e) => setNewContent({ ...newContent, key: e.target.value })} />
      <input type="text" placeholder="Giá trị" onChange={(e) => setNewContent({ ...newContent, value: e.target.value })} />
      <button onClick={addContent}>Thêm nội dung</button>
      <h2>Danh sách nội dung</h2>
      {contents.map(content => (
        <div key={content._id}>
          <h3>{content.key}</h3>
          <textarea defaultValue={content.value} onBlur={(e) => updateContent(content.key, e.target.value)} />
        </div>
      ))}
    </div>
  );
};

export default ContentManagement;
