import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactsDatabase } from '../../database/database';
import './ContactList.css';

export default function ContactList() {
  const [contacts, setContacts] = useState(contactsDatabase);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    const newContacts = contacts.filter(contact => contact.id !== id);
    setContacts(newContacts);
    contactsDatabase.length = 0;
    contactsDatabase.push(...newContacts);
  };

  const handleEdit = (id) => {
    navigate(`/edit-contact/${id}`);
  };

  return (
    <div className="contacts-container">
      <div className="contacts-header">
        <h2 className="contacts-title">Lista de Contatos</h2>
        <button 
          className="add-contact-btn"
          onClick={() => navigate('/add-contact')}
        >
          Adicionar Contato
        </button>
      </div>

      {contacts.length > 0 ? (
        <table className="contacts-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Telefone</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map(contact => (
              <tr key={contact.id}>
                <td>{contact.name}</td>
                <td>{contact.email}</td>
                <td>{contact.phone}</td>
                <td className="action-buttons">
                  <button 
                    className="btn btn-edit"
                    onClick={() => handleEdit(contact.id)}
                  >
                    Editar
                  </button>
                  <button 
                    className="btn btn-delete"
                    onClick={() => handleDelete(contact.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="empty-message">
          Nenhum contato cadastrado.
        </div>
      )}
    </div>
  );
}
