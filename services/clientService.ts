import { Client } from '../types';

const LOCAL_STORAGE_KEY = 'tsr-clients';

// If you set VITE_API_BASE_URL in your Vite environment, the app will use the real API.
const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '';
const useApi = Boolean(API_BASE_URL);

// --- Frontend-only Storage using browser's localStorage ---
// This section makes the app work without a backend.
// It stores all data in your browser.

// Helper to get clients from localStorage
const getClientsFromStorage = (): Client[] => {
  try {
    const clientsJson = localStorage.getItem(LOCAL_STORAGE_KEY);
    return clientsJson ? JSON.parse(clientsJson) : [];
  } catch (error) {
    console.error("Error reading clients from localStorage", error);
    return [];
  }
};

// Helper to save clients to localStorage
const saveClientsToStorage = (clients: Client[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(clients));
  } catch (error) {
    console.error("Error saving clients to localStorage", error);
  }
};

/**
 * Fetches all clients.
 * Simulates an API call by using localStorage.
 */
export const getClients = async (): Promise<Client[]> => {
  if (useApi) {
    try {
      const resp = await fetch(`${API_BASE_URL}/clients`);
      if (!resp.ok) throw new Error('Network response was not ok');
      return await resp.json();
    } catch (err) {
      console.error('Failed to fetch clients from API, falling back to localStorage', err);
      return getClientsFromStorage();
    }
  }

  // Simulate network delay to mimic a real API call
  await new Promise(resolve => setTimeout(resolve, 500));
  return getClientsFromStorage();
};

/**
 * Saves a new client or updates an existing one.
 * Simulates an API call by using localStorage.
 * @param client The client data to save. If it has an 'id', it's an update.
 */
export const saveClient = async (client: Omit<Client, 'id'> | Client): Promise<Client> => {
  if (useApi) {
    const isUpdating = 'id' in client && (client as any).id;
    const url = isUpdating ? `${API_BASE_URL}/clients/${(client as any).id}` : `${API_BASE_URL}/clients`;
    const method = isUpdating ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(client),
    });
    if (!response.ok) throw new Error('Failed to save client');
    return await response.json();
  }

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));

  const clients = getClientsFromStorage();
  let savedClient: Client;

  if ('id' in client && client.id) {
    // Update existing client
    const updatedClients = clients.map(c => (c.id === client.id ? { ...c, ...client } : c));
    saveClientsToStorage(updatedClients);
    savedClient = client as Client;
  } else {
    // Create new client with a unique ID
    savedClient = { ...client, id: new Date().getTime().toString() };
    saveClientsToStorage([...clients, savedClient]);
  }
  return savedClient;
}

/**
 * Deletes a client.
 * Simulates an API call by using localStorage.
 * @param id The ID of the client to delete.
 */
export const deleteClient = async (id: string): Promise<void> => {
  if (useApi) {
    const response = await fetch(`${API_BASE_URL}/clients/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Failed to delete client');
    return;
  }

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  const clients = getClientsFromStorage();
  const updatedClients = clients.filter(c => c.id !== id);
  saveClientsToStorage(updatedClients);
}


/*
// --- REAL API CODE (for when your backend is ready) ---
// To use this, delete the localStorage code above and uncomment this section.
// Make sure your backend server is running at the correct address.

const API_BASE_URL = '/api'; 

export const getClients = async (): Promise<Client[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/clients`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch clients from API", error);
    return [];
  }
};

export const saveClient = async (client: Omit<Client, 'id'> | Client): Promise<Client> => {
   const isUpdating = 'id' in client && client.id;
   const url = isUpdating ? `${API_BASE_URL}/clients/${client.id}` : `${API_BASE_URL}/clients`;
   const method = isUpdating ? 'PUT' : 'POST';

   try {
     const response = await fetch(url, {
       method: method,
       headers: {
         'Content-Type': 'application/json',
       },
       body: JSON.stringify(client),
     });
     if (!response.ok) {
       throw new Error('Failed to save client');
     }
     return await response.json();
   } catch (error) {
     console.error("Error saving client:", error);
     throw error;
   }
}

export const deleteClient = async (id: string): Promise<void> => {
    try {
        const response = await fetch(`${API_BASE_URL}/clients/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Failed to delete client');
        }
    } catch(error) {
        console.error("Error deleting client:", error);
        throw error;
    }
}
*/