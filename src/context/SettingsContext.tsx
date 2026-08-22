import React, { createContext, useContext, useState, useEffect } from 'react';
import { CompanySettings } from '../types';
import { INITIAL_SETTINGS } from '../data/initialData';
import { apiService } from '../services/api';

interface SettingsContextType {
  settings: CompanySettings;
  updateSettings: (newSettings: Partial<CompanySettings>) => Promise<void>;
  isLoading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<CompanySettings>(INITIAL_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiService
      .getSettings()
      .then((data) => {
        if (data && data.businessName) {
          setSettings(data);
        }
      })
      .catch((err) => {
        console.warn('Failed to load online settings, using defaults', err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const updateSettings = async (newSettings: Partial<CompanySettings>) => {
    const updated = await apiService.updateSettings(newSettings);
    setSettings(updated);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, isLoading }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
};
