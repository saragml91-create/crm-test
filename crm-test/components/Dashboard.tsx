
import React, { useState } from 'react';
import { Visit, Tab } from '../types';
import RecordVisitTab from './RecordVisitTab';
import MyVisitsTab from './MyVisitsTab';
import ReportsTab from './ReportsTab';
import DashboardTab from './DashboardTab';
import { Users, FileText, BarChart2, LayoutDashboard } from 'lucide-react';

interface DashboardProps {
  currentUser: string;
  onLogout: () => void;
  visits: Visit[];
  onAddVisit: (visit: Omit<Visit, 'id' | 'timestamp'>) => void;
}

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'recordVisit', label: 'تسجيل زيارة', icon: FileText },
    { id: 'myVisits', label: 'زياراتي', icon: Users },
    { id: 'reports', label: 'التقارير', icon: BarChart2 },
    { id: 'dashboardTab', label: 'لوحة التحكم', icon: LayoutDashboard },
];

const Dashboard: React.FC<DashboardProps> = ({ currentUser, onLogout, visits, onAddVisit }) => {
  const [activeTab, setActiveTab] = useState<Tab>('recordVisit');

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-700">مرحباً، {currentUser}</h2>
        <button
          onClick={onLogout}
          className="bg-[#e74c3c] text-white py-2 px-4 rounded-md font-semibold hover:bg-[#c0392b] transition-colors"
        >
          تسجيل الخروج
        </button>
      </div>
      
      <div className="flex flex-col md:flex-row bg-[#2c3e50] rounded-t-lg overflow-hidden">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-1 text-white p-4 font-semibold text-center transition-colors duration-300 flex items-center justify-center gap-2 ${activeTab === id ? 'bg-[#3498db]' : 'hover:bg-slate-700'}`}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </div>
      
      <div className="bg-white p-5 rounded-b-lg shadow-lg mb-5">
        {activeTab === 'recordVisit' && <RecordVisitTab currentUser={currentUser} onAddVisit={onAddVisit} />}
        {activeTab === 'myVisits' && <MyVisitsTab currentUser={currentUser} visits={visits} />}
        {activeTab === 'reports' && <ReportsTab visits={visits} />}
        {activeTab === 'dashboardTab' && <DashboardTab visits={visits} />}
      </div>
    </div>
  );
};

export default Dashboard;
