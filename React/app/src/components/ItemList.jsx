

import React from 'react';
import axios from 'axios';

export default function ItemList({ items = [], onEdit, onDelete, currentPage, totalPages, onPageChange }) { // hmne app.jsx se import kre hain
  const handleDelete = async (id) => {
    if (window.confirm("Delete this item?")) {
      try {
        await axios.delete(`/items/${id}`);
        onDelete();
      } catch (err) {
        alert("Delete failed!");
      }
    }
  };

  // Agar items nahi hai ya array nahi hai, toh empty table dikhao 
  if (!items || !Array.isArray(items)) {
    return <div>Loading items or no data...</div>;
  }

  return (
    <div>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Title</th>
            <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Description</th>
            <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Status</th>
            <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Date</th>
            <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                No items found. Add one!
              </td>
            </tr>
          ) : (
            items.map(item => (
              <tr key={item._id}>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.title}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.description || '-'}</td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                  <span style={{ 
                    padding: '4px 8px', 
                    borderRadius: '4px',
                    background: item.isActive ? '#d4edda' : '#f8d7da',
                    color: item.isActive ? '#155724' : '#721c24'
                  }}>
                    {item.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                  {new Date(item.createdAt).toLocaleDateString('en-IN')}
                </td>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                  <button 
                    onClick={() => onEdit(item)} 
                    style={{ marginRight: '8px', padding: '6px 12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(item._id)}
                    style={{ padding: '6px 12px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {items.length > 0 && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button 
            disabled={currentPage === 1} 
            onClick={() => onPageChange(currentPage - 1)}
            style={{ padding: '8px 16px', margin: '0 10px' }}
          >
            Previous
          </button>
          <span style={{ fontSize: '16px', fontWeight: 'bold' }}>
            Page {currentPage} of {totalPages || 1}
          </span>
          <button 
            disabled={currentPage === totalPages} 
            onClick={() => onPageChange(currentPage + 1)}
            style={{ padding: '8px 16px', margin: '0 10px' }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
