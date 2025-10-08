
import React from 'react';
import { Client } from '../types';
import ClientCard from './ClientCard';

interface ClientListProps {
  clients: Client[];
  onEdit: (client: Client) => void;
  onDelete: (id: string) => void;
}

const ClientList: React.FC<ClientListProps> = ({ clients, onEdit, onDelete }) => {
  if (clients.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-base-200 rounded-lg animate-fade-in">
        <h2 className="text-2xl font-semibold text-white">No Clients Yet</h2>
        <p className="text-content mt-2">Click "Add Client" to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {clients.map((client, index) => (
        <div key={client.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms`}}>
          <ClientCard client={client} onEdit={onEdit} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
};

export default ClientList;
