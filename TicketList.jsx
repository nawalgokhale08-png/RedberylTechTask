
import React, { useState } from 'react';

function TicketList() {

  const tickets = [
    { id: 1, title: 'Login Issue', status: 'Open' },
    { id: 2, title: 'Payment Failed', status: 'Closed' },
    { id: 3, title: 'Profile Update', status: 'Open' },
    { id: 4, title: 'Page Error', status: 'Pending' },
    { id: 5, title: 'Password Reset', status: 'Closed' },
    { id: 6, title: 'API Error', status: 'Open' }
  ];

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);

  const limit = 2;

  
  const filteredTickets = tickets.filter((item) => {
    return (
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (status === 'All' || item.status === status)
    );
  });


  const totalPages = Math.ceil(filteredTickets.length / limit);

  const start = (page - 1) * limit;

  const displayTickets = filteredTickets.slice(
    start,
    start + limit
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>

      <h2>Ticket List</h2>

      
      <input
        type="text"
        placeholder="Search ticket"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* Status Filter */}
      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          setPage(1);
        }}
      >
        <option value="All">All</option>
        <option value="Open">Open</option>
        <option value="Closed">Closed</option>
        <option value="Pending">Pending</option>
      </select>

     
      {displayTickets.map((item) => (
        <div
          key={item.id}
          style={{
            border: '1px solid gray',
            padding: '10px',
            margin: '10px 0',
            width: '250px'
          }}
        >
          <h3>{item.title}</h3>
          <p>Status: {item.status}</p>
        </div>
      ))}

     
      {displayTickets.length === 0 && (
        <p>No tickets found</p>
      )}

      
      <div style={{ marginTop: '20px' }}>

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span style={{ margin: '0 15px' }}>
          Page {totalPages === 0 ? 0 : page} / {totalPages}
        </span>

        <button
          disabled={page >= totalPages || totalPages === 0}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default TicketList;
