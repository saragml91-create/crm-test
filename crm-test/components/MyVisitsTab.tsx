
import React, { useMemo } from 'react';
import { Visit } from '../types';
import { exportMyVisitsToCSV } from '../utils/csvExporter';
import { Download } from 'lucide-react';

interface MyVisitsTabProps {
  currentUser: string;
  visits: Visit[];
}

const MyVisitsTab: React.FC<MyVisitsTabProps> = ({ currentUser, visits }) => {
  const myVisits = useMemo(() => {
    return visits
      .filter(visit => visit.user === currentUser)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [visits, currentUser]);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-2xl font-bold mb-4 text-slate-800">سجل زياراتي</h3>
      <div className="my-4">
        <button
          onClick={() => exportMyVisitsToCSV(myVisits, currentUser)}
          className="inline-flex items-center gap-2 bg-[#2ecc71] text-white py-2 px-4 rounded-md font-semibold hover:bg-[#27ae60] transition-colors"
        >
          <Download size={18} />
          <span>تصدير إلى Excel</span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-100">
              <th className="p-3 font-semibold text-sm text-slate-600 border-b">التاريخ</th>
              <th className="p-3 font-semibold text-sm text-slate-600 border-b">المستخدم الذي تمت زيارته</th>
              <th className="p-3 font-semibold text-sm text-slate-600 border-b">ملاحظات</th>
            </tr>
          </thead>
          <tbody>
            {myVisits.length > 0 ? (
              myVisits.map(visit => (
                <tr key={visit.id} className="hover:bg-slate-50">
                  <td className="p-3 border-b border-slate-200">{formatDate(visit.date)}</td>
                  <td className="p-3 border-b border-slate-200">{visit.visitedUser}</td>
                  <td className="p-3 border-b border-slate-200 whitespace-pre-wrap">{visit.notes || '-'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="text-center p-4 text-gray-500">لا توجد زيارات مسجلة</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyVisitsTab;
