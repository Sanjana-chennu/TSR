
import React from 'react';
import { Client, ClientLevel } from '../types';
import { EditIcon, TrashIcon } from './Icons';

interface ClientCardProps {
  client: Client;
  onEdit: (client: Client) => void;
  onDelete: (id: string) => void;
}

const levelColors: Record<ClientLevel, string> = {
  [ClientLevel.Bronze]: 'bg-yellow-700 text-yellow-100',
  [ClientLevel.Silver]: 'bg-gray-500 text-gray-100',
  [ClientLevel.Gold]: 'bg-yellow-500 text-yellow-900',
  [ClientLevel.Platinum]: 'bg-indigo-400 text-indigo-900',
};


const ClientCard: React.FC<ClientCardProps> = ({ client, onEdit, onDelete }) => {
  return (
    <div className="bg-base-200 rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">{client.name}</h3>
            <p className="text-sm text-content">{client.companyName}</p>
          </div>
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full ${levelColors[client.clientLevel]}`}
          >
            {client.clientLevel}
          </span>
        </div>
        <p className="text-sm text-content mb-2"><span className="font-semibold text-gray-400">Strategy:</span> {client.strategy || 'N/A'}</p>
        <p className="text-sm text-content mb-2"><span className="font-semibold text-gray-400">Geography:</span> {client.geography || 'N/A'}</p>
        <p className="text-sm text-content mb-4"><span className="font-semibold text-gray-400">Agreement:</span> {client.distributionAgreement}</p>
        {client.atRiskStatus && (
           <p className="text-sm font-semibold text-red-400 bg-red-900/50 p-2 rounded-md mb-4">
            At Risk: {client.atRiskDetails || 'No details provided.'}
          </p>
        )}
      </div>
      <div className="flex justify-end items-center gap-3 mt-4 pt-4 border-t border-base-300">
        <button
          onClick={() => onEdit(client)}
          className="p-2 rounded-full text-gray-400 hover:bg-base-300 hover:text-white transition-colors"
          aria-label="Edit client"
        >
          <EditIcon />
        </button>
        <button
          onClick={() => onDelete(client.id)}
          className="p-2 rounded-full text-gray-400 hover:bg-red-900/50 hover:text-red-400 transition-colors"
          aria-label="Delete client"
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
};

export default ClientCard;