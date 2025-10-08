import React, { useState, useCallback } from 'react';
import { Client, ClientLevel, DistributionAgreementStatus } from '../types';
import { CLIENT_LEVEL_OPTIONS, DISTRIBUTION_AGREEMENT_OPTIONS } from '../constants';
import { ChevronDownIcon, XIcon } from './Icons';

interface ClientFormModalProps {
  client: Client | null;
  onClose: () => void;
  onSave: (client: Client | Omit<Client, 'id'>) => void;
}

const defaultState: Omit<Client, 'id'> = {
  name: '', companyName: '', companyType: '', companyCity: '',
  countryOfDomicile: '', officeTelephone: '', address: '',
  atRiskStatus: false, atRiskDetails: '', onboardingDate: '',
  distributionAgreement: DistributionAgreementStatus.InProgress, fund: '', strategy: '',
  sector: '', geography: '', client: '', clientLevel: ClientLevel.Bronze,
  size: '', probability: '', probabilityAdjusted: ''
};

const Section: React.FC<{ title: string; colorClass: string; children: React.ReactNode; }> = ({ title, colorClass, children }) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <div className="border border-base-300 rounded-lg mb-4">
            <button type="button" onClick={() => setIsOpen(!isOpen)} className={`w-full flex justify-between items-center p-3 rounded-t-lg ${colorClass}`}>
                <h3 className="font-semibold">{title}</h3>
                <ChevronDownIcon className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <div className="p-4 bg-base-200/50 rounded-b-lg">{children}</div>}
        </div>
    )
}


const ClientFormModal: React.FC<ClientFormModalProps> = ({ client, onClose, onSave }) => {
  const [formData, setFormData] = useState<Client | Omit<Client, 'id'>>(client || defaultState);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 animate-fade-in">
      <div className="bg-base-200 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-slide-up">
        <div className="flex justify-between items-center p-4 border-b border-base-300">
          <h2 className="text-2xl font-bold text-white">{client ? 'Edit Client' : 'Add New Client'}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-base-300 transition-colors">
            <XIcon />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6">
            <Section title="Company Information" colorClass="bg-green-800/50 text-green-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="Contact Name" required className="input-style" />
                    <input name="companyName" value={formData.companyName} onChange={handleChange} placeholder="Company Name" required className="input-style" />
                    <input name="companyType" value={formData.companyType} onChange={handleChange} placeholder="Company Type (C)" className="input-style" />
                    <input name="companyCity" value={formData.companyCity} onChange={handleChange} placeholder="Company City" className="input-style" />
                    <input name="countryOfDomicile" value={formData.countryOfDomicile} onChange={handleChange} placeholder="Country of Domicile" className="input-style" />
                    <input name="officeTelephone" value={formData.officeTelephone} onChange={handleChange} placeholder="Office Telephone" className="input-style" />
                    <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="input-style md:col-span-2" rows={2}></textarea>
                    <div className="flex items-center gap-3"><input type="checkbox" name="atRiskStatus" checked={formData.atRiskStatus} onChange={handleChange} className="checkbox-style" /><label>At Risk</label></div>
                    <textarea name="atRiskDetails" value={formData.atRiskDetails} onChange={handleChange} placeholder="At Risk Details" className="input-style" rows={2} disabled={!formData.atRiskStatus}/>
                    <input type="date" name="onboardingDate" value={formData.onboardingDate} onChange={handleChange} className="input-style" />
                     <select name="distributionAgreement" value={formData.distributionAgreement} onChange={handleChange} className="input-style">
                        {DISTRIBUTION_AGREEMENT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                     </select>
                </div>
            </Section>
             <Section title="Strategy & Fund Details" colorClass="bg-blue-800/50 text-blue-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <input name="fund" value={formData.fund} onChange={handleChange} placeholder="Fund" className="input-style" />
                    <input name="strategy" value={formData.strategy} onChange={handleChange} placeholder="Strategy" className="input-style" />
                    <input name="sector" value={formData.sector} onChange={handleChange} placeholder="Sector" className="input-style" />
                    <input name="geography" value={formData.geography} onChange={handleChange} placeholder="Geography" className="input-style" />
                </div>
            </Section>
            <Section title="Sales & Client Metrics" colorClass="bg-orange-800/50 text-orange-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     <input name="client" value={formData.client} onChange={handleChange} placeholder="Client Contact" className="input-style" />
                     <select name="clientLevel" value={formData.clientLevel} onChange={handleChange} className="input-style">
                        {CLIENT_LEVEL_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                     </select>
                    <input name="size" value={formData.size} onChange={handleChange} placeholder="Size" type="number" className="input-style" />
                    <input name="probability" value={formData.probability} onChange={handleChange} placeholder="Probability %" type="number" className="input-style" />
                    <input name="probabilityAdjusted" value={formData.probabilityAdjusted} onChange={handleChange} placeholder="Probability Adjusted" type="number" className="input-style" />
                </div>
            </Section>
            <style>{`
                .input-style { background-color: #374151; border: 1px solid #4b5563; color: #d1d5db; border-radius: 0.5rem; padding: 0.75rem; width: 100%; transition: border-color 0.2s; }
                .input-style:focus { outline: none; border-color: #4f46e5; }
                .input-style::placeholder { color: #9ca3af; }
                .input-style:disabled { background-color: #4b5563; cursor: not-allowed; }
                .checkbox-style { width: 1rem; height: 1rem; background-color: #374151; border-radius: 0.25rem; border: 1px solid #4b5563; }
                .checkbox-style:checked { background-color: #4f46e5; }
            `}</style>
        </form>
         <div className="flex justify-end p-4 border-t border-base-300">
          <button onClick={onClose} type="button" className="bg-base-300 hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-lg mr-2 transition-colors">Cancel</button>
          <button onClick={handleSubmit} type="submit" className="bg-brand-primary hover:bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg shadow-lg transform hover:-translate-y-0.5 transition-all">Save Client</button>
        </div>
      </div>
    </div>
  );
};

export default ClientFormModal;