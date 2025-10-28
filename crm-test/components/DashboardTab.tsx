
import React, { useMemo } from 'react';
import { Visit } from '../types';
import { CONTACTS, USERS } from '../constants';
import StatCard from './StatCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardTabProps {
  visits: Visit[];
}

const DashboardTab: React.FC<DashboardTabProps> = ({ visits }) => {
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    
    const totalVisits = visits.length;
    const todayVisits = visits.filter(v => v.date === today).length;

    const getTopItem = (key: 'user' | 'visitedUser', list: string[]) => {
      if (visits.length === 0) return '-';
      const counts = visits.reduce((acc, visit) => {
        acc[visit[key]] = (acc[visit[key]] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const topItem = Object.keys(counts).reduce((a, b) => (counts[a] > counts[b] ? a : b), '');
      return topItem || '-';
    };

    const mostActiveUser = getTopItem('user', USERS);
    const mostVisitedUser = getTopItem('visitedUser', CONTACTS);

    return { totalVisits, todayVisits, mostActiveUser, mostVisitedUser };
  }, [visits]);

  const chartData = useMemo(() => {
    const last7Days: string[] = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        last7Days.push(d.toISOString().split('T')[0]);
    }

    return last7Days.map(date => {
        const count = visits.filter(v => v.date === date).length;
        const formattedDate = new Date(date).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' });
        return { name: formattedDate, 'عدد الزيارات': count };
    });
  }, [visits]);


  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard label="إجمالي الزيارات" value={stats.totalVisits} />
        <StatCard label="الزيارات اليوم" value={stats.todayVisits} />
        <StatCard label="أكثر المستخدمين نشاطاً" value={stats.mostActiveUser} />
        <StatCard label="المستخدم الأكثر زيارة" value={stats.mostVisitedUser} />
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-2xl font-bold mb-6 text-slate-800">إحصائيات الزيارات (آخر 7 أيام)</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip
                contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #cccccc',
                    direction: 'rtl',
                }}
                labelStyle={{ fontWeight: 'bold' }}
              />
              <Legend />
              <Bar dataKey="عدد الزيارات" fill="#3498db" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardTab;
