import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ContactPage = () => {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/contents/contact_phone')
      .then(response => {
        setPhone(response.data.value);
      })
      .catch((error) => {
        console.log(error);
      })

    axios.get('http://localhost:5000/contents/contact_email')
      .then(response => {
        setEmail(response.data.value);
      })
      .catch((error) => {
        console.log(error);
      })

    axios.get('http://localhost:5000/contents/contact_address')
      .then(response => {
        setAddress(response.data.value);
      })
      .catch((error) => {
        console.log(error);
      })
  }, []);

  return (
    <div>
      <h1>Liên hệ</h1>
      <p>Số điện thoại: {phone}</p>
      <p>Email: {email}</p>
      <p>Địa chỉ: {address}</p>
    </div>
  );
};

export default ContactPage;
