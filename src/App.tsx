import { useState } from 'react';
import { SearchBar } from './components/SearchBar';

function App() {
  const [search, setSearch] = useState('');

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Lista de Usuários</h1>

      <SearchBar value={search} onChange={setSearch} />
    </div>
  );
}

export default App;