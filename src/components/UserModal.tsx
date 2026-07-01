import type { User } from '../types/user';

interface UserModalProps {
  user: User | null;
  onClose: () => void;
}

export const UserModal = ({ user, onClose }: UserModalProps) => {
  if (!user) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', maxWidth: '400px', width: '100%' }}>
        <h2>Detalhes do Usuário</h2>
        <p><strong>Nome:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Telefone:</strong> {user.phone}</p>
        <p><strong>Empresa:</strong> {user.company.name}</p>
        <p><strong>Cidade:</strong> {user.address.city}</p>
        <button onClick={onClose} style={{ marginTop: '16px', padding: '8px 16px' }}>Fechar</button>
      </div>
    </div>
  );
};