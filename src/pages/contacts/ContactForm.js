import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { contactsDatabase } from '../../database/database';
import './ContactForm.css';

export default function ContactForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (id) {
      const contact = contactsDatabase.find(c => c.id === parseInt(id));
      if (contact) {
        setFormData(contact);
      }
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (id) {
    
      const index = contactsDatabase.findIndex(c => c.id === parseInt(id));
      if (index !== -1) {
        contactsDatabase[index] = { ...formData, id: parseInt(id) };
      }
    } else {
      const newId = contactsDatabase.length > 0 
        ? Math.max(...contactsDatabase.map(c => c.id)) + 1 
        : 1;
      contactsDatabase.push({ ...formData, id: newId });
    }

    navigate('/lista');
  };

  return (
    <div className="contact-form-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2 className="contact-form-title">
          {id ? 'Editar Contato' : 'Novo Contato'}
        </h2>
        
        <div className="contact-form-group">
          <label htmlFor="name">Nome:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="contact-form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="contact-form-group">
          <label htmlFor="phone">Telefone:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="contact-form-buttons">
          <button 
            type="button" 
            className="contact-form-cancel"
            onClick={() => navigate('/lista')}
          >
            Cancelar
          </button>
          <button type="submit" className="contact-form-submit">
            {id ? 'Salvar' : 'Cadastrar'}
          </button>
        </div>
      </form>
    </div>
  );
}
