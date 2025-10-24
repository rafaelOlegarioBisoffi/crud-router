import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactsDatabase } from '../../database/database';
import './home.css';

export default function Home({ currentUser }) {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalContacts: 0,
        lastContact: null,
        currentTime: new Date().toLocaleTimeString()
    });

    useEffect(() => {
        setStats({
            totalContacts: contactsDatabase.length,
            lastContact: contactsDatabase[contactsDatabase.length - 1],
            currentTime: new Date().toLocaleTimeString()
        });

        const timer = setInterval(() => {
            setStats(prev => ({
                ...prev,
                currentTime: new Date().toLocaleTimeString()
            }));
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const username = currentUser || 'Usuário';

    return (
        <div className="home-container">
            <div className="welcome-section">
                <h1 className="home-title">Olá, {username}! </h1>
                <p className="home-subtitle">Bem-vindo ao seu gerenciador de contatos</p>
                <div className="time-display">{stats.currentTime}</div>
            </div>

            <div className="stats-section">
                <div className="stat-card">
                    <h3>Total de Contatos</h3>
                    <div className="stat-number">{stats.totalContacts}</div>
                </div>
                {stats.lastContact && (
                    <div className="stat-card">
                        <h3>Último Contato Adicionado</h3>
                        <div className="last-contact">
                            <p>{stats.lastContact.name}</p>
                            <small>{stats.lastContact.email}</small>
                        </div>
                    </div>
                )}
            </div>

            <div className="home-cards">
                <div className="home-card" onClick={() => navigate('/lista')}>
                    <div className="card-icon">📋</div>
                    <h3 className="card-title">Lista de Contatos</h3>
                    <p className="card-description">
                        Visualize e gerencie todos os seus contatos em um só lugar
                    </p>
                </div>

                <div className="home-card" onClick={() => navigate('/add-contact')}>
                    <div className="card-icon">➕</div>
                    <h3 className="card-title">Novo Contato</h3>
                    <p className="card-description">
                        Adicione um novo contato à sua lista de forma rápida e fácil
                    </p>
                </div>
            </div>
        </div>
    );
}