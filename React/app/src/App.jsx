import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

function App() {
  const [items, setItems] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [sort, setSort] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [editingItem, setEditingItem] = useState(null);

  const fetchItems = async () => {
    const res = await axios.get(`/items`, {
      params: { page: currentPage, limit, sort, order }
    });
    setItems(res.data.items);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchItems();
  }, [currentPage, limit, sort, order]);

  const handleSuccess = () => {
    setEditingItem(null);
    fetchItems();
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>MERN CRUD App</h1>
      
      <ItemForm 
        editingItem={editingItem} 
        onSuccess={handleSuccess} 
        clearEdit={() => setEditingItem(null)}
      />

      <div style={{ margin: '20px 0', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <select value={limit} onChange={(e) => { setLimit(e.target.value); setCurrentPage(1); }}>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>

        <select value={`${sort}:${order}`} onChange={(e) => {
          const [s, o] = e.target.value.split(':');
          setSort(s);
          setOrder(o);
          setCurrentPage(1);
        }}>
          <option value="title:asc">Title (A-Z)</option>
          <option value="title:desc">Title (Z-A)</option>
          <option value="createdAt:desc">Date (Newest)</option>
          <option value="createdAt:asc">Date (Oldest)</option>
        </select>
      </div>

      <ItemList 
        items={items}
        onEdit={setEditingItem}
        onDelete={handleSuccess}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default App;