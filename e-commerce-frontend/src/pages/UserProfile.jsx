import React from 'react';
import { useAuth } from '../context/AuthContext';

const UserProfile = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <div className="form-container">
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Meu Perfil</h1>
        
        <div style={{ textAlign: 'center' }}>
          <div 
            style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2rem',
              margin: '0 auto 1rem'
            }}
          >
            {user?.nome?.charAt(0).toUpperCase()}
          </div>
          
          <h2>{user?.nome}</h2>
          <p style={{ color: '#666', marginBottom: '2rem' }}>{user?.email}</p>
          
          <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '5px' }}>
            <p><strong>Membro desde:</strong> {new Date(user?.created_at).toLocaleDateString('pt-BR')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;