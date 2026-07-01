import type { User } from '../types/user';

interface UserCardProps {
  user: User;
  onClick: () => void;
}

export const UserCard = ({ user, onClick }: UserCardProps) => {
  return (
    <div 
      onClick={onClick}
      style={{ padding: '12px', border: '2px solid #ddd', borderRadius: '8px', marginBottom: '8px', cursor: 'pointer' }}
    >
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
};