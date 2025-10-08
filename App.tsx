import React, { useState, useEffect, useCallback } from 'react';
import { Client } from './types';
import { getClients, saveClient, deleteClient as deleteClientAPI } from './services/clientService';
import Header from './components/Header';
import ClientList from './components/ClientList';
import ClientFormModal from './components/ClientFormModal';
import { PlusIcon } from './components/Icons';

const App: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchClients = useCallback(async () => {
    setIsLoading(true);
    const fetchedClients = await getClients();
    setClients(fetchedClients);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  const handleOpenModal = (client?: Client) => {
    setEditingClient(client || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingClient(null);
  };

  const handleSaveClient = async (clientData: Omit<Client, 'id'> | Client) => {
    try {
        const savedClient = await saveClient(clientData);
        if ('id' in clientData && clientData.id) { // it's an update
             setClients(clients.map((c) => (c.id === savedClient.id ? savedClient : c)));
        } else { // it's a new client
            setClients([...clients, savedClient]);
        }
        handleCloseModal();
    } catch (error) {
        console.error("Could not save the client:", error);
        // Here you could add user-facing error handling, e.g., a toast notification
    }
  };
  
  const handleDeleteClient = async (id: string) => {
    try {
        await deleteClientAPI(id);
        setClients(clients.filter(c => c.id !== id));
    } catch(error) {
         console.error("Could not delete the client:", error);
    }
  };


  return (
    <div className="min-h-screen bg-base-100 text-content font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="flex justify-between items-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-white">Client Pipeline</h1>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 bg-brand-primary hover:bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
          >
            <PlusIcon />
            Add Client
          </button>
        </div>
        {isLoading ? (
            <div className="text-center py-16 text-xl">Loading clients...</div>
        ) : (
            <ClientList clients={clients} onEdit={handleOpenModal} onDelete={handleDeleteClient}/>
        )}
      </main>
      {isModalOpen && (
        <ClientFormModal
          client={editingClient}
          onClose={handleCloseModal}
          onSave={handleSaveClient}
        />
      )}
    </div>
  );
};

export default App;
