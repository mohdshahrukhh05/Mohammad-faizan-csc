
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AITools } from './components/AITools';
import { StatusTracker } from './components/StatusTracker';
import { Modal } from './components/Modal';
import { ServiceRequest, AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [modalContent, setModalContent] = useState<{ title: string; message: string; } | null>(null);

  const navigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };
  
  const addRequest = (name: string, service: string) => {
    const requestId = `MFJSK-${Date.now()}`;
    const newRequest: ServiceRequest = {
      id: requestId,
      name,
      service,
      status: 'Pending'
    };
    setRequests(prev => [...prev, newRequest]);
    setModalContent({
      title: 'Request Submitted Successfully!',
      message: `Thank you, ${name}. Your request for "${service}" has been received. Your Request ID is ${requestId}. Please contact us at 8534983041 or 9045174146 for immediate processing.`,
    });
  };

  const getRequestStatus = useCallback((id: string): ServiceRequest | undefined => {
    return requests.find(req => req.id.toLowerCase() === id.toLowerCase());
  }, [requests]);

  const renderContent = () => {
    switch (currentView) {
      case AppView.AI_TOOLS:
        return <AITools />;
      case AppView.TRACK_STATUS:
        return <StatusTracker getRequestStatus={getRequestStatus} />;
      case AppView.HOME:
      default:
        return (
          <>
            <Hero navigate={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} />
            <Services />
            <About />
            <Contact addRequest={addRequest} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-gray-800">
      <Header currentView={currentView} navigate={navigate} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
      {modalContent && (
        <Modal
          title={modalContent.title}
          message={modalContent.message}
          onClose={() => setModalContent(null)}
        />
      )}
    </div>
  );
};

export default App;
