import { useState } from 'react';
import { ConfigProvider } from 'antd';
import Layout          from './components/Layout';
import Dashboard       from './pages/Dashboard';
import Pipeline        from './pages/Pipeline';
import CallEntryList   from './pages/CallEntryList';
import CreateCallEntry from './pages/CreateCallEntry';
import ViewCallEntry   from './pages/ViewCallEntry';
import Booking         from './pages/Booking';
import Shipment        from './pages/Shipment';
import Enquiry         from './pages/Enquiry';
import Quotation       from './pages/Quotation';
import CreatePipeline  from './pages/CreatePipeline';

const BREADCRUMBS = {
  dashboard:        ['Dashboard'],
  pipeline:         ['Dashboard', 'Sales Organizer', 'Pipe Line', 'Pipeline Data'],
  'call-list':      ['Dashboard', 'Sales Organizer', 'Call Entry', 'Call Entry List'],
  'create-call':    ['Dashboard', 'Sales Organizer', 'Call Entry', 'Create Call Entry'],
  'view-call':      ['Dashboard', 'Sales Organizer', 'Call Entry', 'View Call Entry'],
  'create-pipeline':['Dashboard', 'Sales Organizer', 'Pipe Line', 'Create Pipeline'],
  booking:          ['Dashboard', 'Booking'],
  shipment:         ['Dashboard', 'Shipment'],
  enquiry:          ['Dashboard', 'Sales Organizer', 'Enquiry'],
  quotation:        ['Dashboard', 'Sales Organizer', 'Quotation'],
};

function renderPage(page, onNavigate) {
  switch (page) {
    case 'dashboard':        return <Dashboard       onNavigate={onNavigate} />;
    case 'pipeline':         return <Pipeline        onNavigate={onNavigate} />;
    case 'call-list':        return <CallEntryList   onNavigate={onNavigate} />;
    case 'create-call':      return <CreateCallEntry onNavigate={onNavigate} />;
    case 'view-call':        return <ViewCallEntry   onNavigate={onNavigate} />;
    case 'create-pipeline':  return <CreatePipeline  onNavigate={onNavigate} />;
    case 'booking':          return <Booking         onNavigate={onNavigate} />;
    case 'shipment':         return <Shipment        onNavigate={onNavigate} />;
    case 'enquiry':          return <Enquiry         onNavigate={onNavigate} />;
    case 'quotation':        return <Quotation       onNavigate={onNavigate} />;
    default:
      return (
        <div className="flex flex-col items-center justify-center h-64 text-gray-400 gap-3">
          <span className="text-5xl">🚧</span>
          <p className="text-lg font-semibold">Page under construction</p>
          <button onClick={() => onNavigate('dashboard')} className="text-sm text-primary-600 hover:underline">
            ← Back to Dashboard
          </button>
        </div>
      );
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#0d6b6b',
          borderRadius: 12,
          fontFamily: "'DM Sans', sans-serif",
          colorBgBase: '#ffffff',
        },
        components: {
          Layout: {
            headerBg: '#ffffff',
            siderBg: '#ffffff',
          },
          Menu: {
            itemBg: 'transparent',
            itemSelectedBg: '#e6f4f4',
            itemSelectedColor: '#0d6b6b',
            itemHoverBg: '#f5f7f9',
            itemActiveBg: '#e6f4f4',
            subMenuItemBg: 'transparent',
          }
        }
      }}
    >
      <Layout
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        breadcrumb={BREADCRUMBS[currentPage]}
      >
        {renderPage(currentPage, setCurrentPage)}
      </Layout>
    </ConfigProvider>
  );
}
