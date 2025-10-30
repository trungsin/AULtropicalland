import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AboutPage = () => {
  const [quality, setQuality] = useState('');
  const [expertise, setExpertise] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/contents/quality')
      .then(response => {
        setQuality(response.data.value);
      })
      .catch((error) => {
        console.log(error);
      })

    axios.get('http://localhost:5000/contents/expertise')
      .then(response => {
        setExpertise(response.data.value);
      })
      .catch((error) => {
        console.log(error);
      })
  }, []);

  return (
    <div>
      <h1>Giới thiệu</h1>
      <section>
        <h2>Chất lượng sản phẩm</h2>
        <p>{quality}</p>
      </section>
      <section>
        <h2>Lợi thế chuyên môn</h2>
        <p>{expertise}</p>
      </section>
    </div>
  );
};

export default AboutPage;
