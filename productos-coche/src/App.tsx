import React from 'react';
import ProductList from './components/ProductList';

const App: React.FC = () => {
  return (
    <div>
      <h1 className="text-center mt-4">Productos de Coche</h1>
      <ProductList />
    </div>
  );
};

export default App;
