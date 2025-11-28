import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ItemForm({ editingItem, onSuccess, clearEdit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isActive, setIsActive] = useState(true);

  // useEffect(() => {
  //   if (editingItem) {
  //     setTitle(editingItem.title);
  //     setDescription(editingItem.description || '');
  //     setIsActive(editingItem.isActive);
  //   } else {
  //     setTitle('');
  //     setDescription('');
  //     setIsActive(true);
  //   }
  // }, [editingItem]);

  useEffect(() => {
  if (editingItem) {
    setTitle(editingItem.title || '');
    setDescription(editingItem.description || '');
    setIsActive(editingItem.isActive === true || editingItem.isActive === false 
                 ? editingItem.isActive 
                 : true); 
  } else {
    setTitle('');
    setDescription('');
    setIsActive(true);
  }
}, [editingItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");

    try {
      if (editingItem) {
        await axios.put(`/items/${editingItem._id}`, { title, description, isActive });
      } else {
        await axios.post('/items', { title, description, isActive });
      }
      onSuccess();
    } catch (err) {
      alert("Error: " + err.response?.data?.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc' }}>
      <h2>{editingItem ? 'Edit' : 'Add'} Item</h2>
      <input
        type="text"
        placeholder="Title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: '100%', padding: '8px', margin: '5px 0' }}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ width: '100%', padding: '8px', margin: '5px 0' }}
      />
      <label>
        <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
        Active
      </label>
      <br />
      <button type="submit" style={{ marginRight: '10px', padding: '8px 15px' }}>
        {editingItem ? 'Update' : 'Add'} Item
      </button>
      {editingItem && (
        <button type="button" onClick={clearEdit}>Cancel</button>
      )}
    </form>
  );
}