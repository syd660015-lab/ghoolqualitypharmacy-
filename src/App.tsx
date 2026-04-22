/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar, Header } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Audit } from './components/Audit';
import { PatientExperience } from './components/PatientExperience';
import { RiskManagement } from './components/RiskManagement';
import { Training } from './components/Training';

import { Settings as SettingsComponent } from './components/Settings';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [facilityName, setFacilityName] = useState('مستشفى العريش العام');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'audit': return <Audit />;
      case 'experience': return <PatientExperience />;
      case 'risk': return <RiskManagement />;
      case 'training': return <Training />;
      case 'settings': return <SettingsComponent facilityName={facilityName} setFacilityName={setFacilityName} />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />
      
      <div className="flex-1 flex flex-col lg:ml-64 min-w-0 font-sans">
        <Header setIsOpen={setIsSidebarOpen} facilityName={facilityName} />
        
        <main className="flex-1 p-4 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -5 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
        
        <footer className="p-4 lg:p-8 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400 font-medium tracking-tight">
            Quality-Tech Health Platform &copy; 2026 • Digitally Enhanced Framework for TQM 
            <span className="mx-2">|</span> 
            Powered by North Sinai Health Directorate
          </p>
        </footer>
      </div>
    </div>
  );
}

