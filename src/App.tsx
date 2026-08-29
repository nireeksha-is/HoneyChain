import { useState } from 'react';
import type { NavigationTab } from './types';
import { AppShell } from './components/layout/AppShell';
import { BeekeeperDashboard } from './features/dashboard/BeekeeperDashboard';
import { HivesPlaceholder } from './features/hives/HivesPlaceholder';
import { VirtualIotPlaceholder } from './features/virtual-iot/VirtualIotPlaceholder';
import { BatchesPlaceholder } from './features/batches/BatchesPlaceholder';
import { LedgerPlaceholder } from './features/ledger/LedgerPlaceholder';
import { QrPlaceholder } from './features/qr/QrPlaceholder';
import { AuthPlaceholder } from './features/auth/AuthPlaceholder';

export function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <BeekeeperDashboard onNavigate={setActiveTab} />;
      case 'hives':
        return <HivesPlaceholder />;
      case 'virtual-iot':
        return <VirtualIotPlaceholder />;
      case 'batches':
        return <BatchesPlaceholder />;
      case 'ledger':
        return <LedgerPlaceholder />;
      case 'qr':
        return <QrPlaceholder />;
      case 'auth':
        return <AuthPlaceholder />;
      default:
        return <BeekeeperDashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <AppShell activeTab={activeTab} onSelectTab={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}

export default App;
