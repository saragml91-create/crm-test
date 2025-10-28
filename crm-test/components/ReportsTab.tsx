
import React, { useState, useMemo } from 'react';
import { Visit } from '../types';
import { USERS } from '../constants';
import { exportAllVisitsToCSV } from '../utils/csvExporter';
import { Download } from 'lucide-react';

interface ReportsTabProps {
  visits: Visit[];
}

const ReportsTab: React.FC<ReportsTabProps> = ({ visits }) => {
  const [userFilter, setUserFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filteredVisits = useMemo(() => {
    return visits
      .filter(visit => {
        const userMatch = userFilter === 'all' || visit.user === userFilter;
        const dateFromMatch = !dateFrom || visit.date >= dateFrom;
        const dateToMatch = !dateTo || visit.date <= dateTo;
        return userMatch && dateFromMatch && dateToMatch;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [visits, userFilter, dateFrom, dateTo]);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
  };
  
  const resetFilters = () => {
    setUserFilter('all');
    setDateFrom('');
    setDateTo('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-2xl font-bold mb-4 text-slate-800">تقارير الزيارات</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 p-4 border rounded-lg bg-slate-50">
        <div>
          <label htmlFor="reportUser" className="block mb-1 font-semibold text-sm text-gray-600">تصفية حسب المستخدم</label>
          <select id="reportUser" value={userFilter} onChange={e => setUserFilter(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md bg-white">
            <option value="all">جميع المستخدمين</option>
            {USERS.map(user => <option key={user} value={user}>{user}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="reportDateFrom" className="block mb-1 font-semibold text-sm text-gray-600">من تاريخ</label>
          <input type="date" id="reportDateFrom" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
        </div>
        <div>
          <label htmlFor="reportDateTo" className="block mb-1 font-semibold text-sm text-gray-600">إلى تاريخ</label>
          <input type="date" id="reportDateTo" value={dateTo} onChange={e => setDateTo(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
        </div>
        <div className="self-end">
             <button onClick={resetFilters} className="w-full bg-gray-500 text-white py-2 px-4 rounded-md font-semibold hover:bg-gray-600 transition-colors">
                 إعادة تعيين
            </button>
        </div>
      </div>

      <div className="my-4">
        <button
          onClick={() => exportAllVisitsToCSV(filteredVisits)}
          className="inline-flex items-center gap-2 bg-[#2ecc71] text-white py-2 px-4 rounded-md font-semibold hover:bg-[#27ae60] transition-colors"
        >
          <Download size={18} />
          <span>تصدير النتائج إلى Excel</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-100">
              <th className="p-3 font-semibold text-sm text-slate-600 border-b">المستخدم</th>
              <th className="p-3 font-semibold text-sm text-slate-600 border-b">المستخدم الذي تمت زيارته</th>
              <th className="p-3 font-semibold text-sm text-slate-600 border-b">التاريخ</th>
              <th className="p-3 font-semibold text-sm text-slate-600 border-b">ملاحظات</th>
            </tr>
          </thead>
          <tbody>
            {filteredVisits.length > 0 ? (
              filteredVisits.map(visit => (
                <tr key={visit.id} className="hover:bg-slate-50">
                  <td className="p-3 border-b border-slate-200">{visit.user}</td>
                  <td className="p-3 border-b border-slate-200">{visit.visitedUser}</td>
                  <td className="p-3 border-b border-slate-200">{formatDate(visit.date)}</td>
                  <td className="p-3 border-b border-slate-200 whitespace-pre-wrap">{visit.notes || '-'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center p-4 text-gray-500">لا توجد زيارات تطابق معايير البحث</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsTab;
