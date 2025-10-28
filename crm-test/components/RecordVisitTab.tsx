
import React, { useState, useEffect } from 'react';
import { CONTACTS } from '../constants';
import { Visit } from '../types';

interface RecordVisitTabProps {
  currentUser: string;
  onAddVisit: (visit: Omit<Visit, 'id' | 'timestamp'>) => void;
}

const getTodayDateString = () => new Date().toISOString().split('T')[0];

const RecordVisitTab: React.FC<RecordVisitTabProps> = ({ currentUser, onAddVisit }) => {
  const [date, setDate] = useState(getTodayDateString());
  const [visitedUser, setVisitedUser] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !visitedUser) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }
    onAddVisit({
      user: currentUser,
      visitedUser,
      date,
      notes,
    });
    
    // Reset form
    setDate(getTodayDateString());
    setVisitedUser('');
    setNotes('');
    alert('تم حفظ الزيارة بنجاح');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-2xl font-bold mb-6 text-slate-800">تسجيل زيارة جديدة</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="visitDate" className="block mb-2 font-semibold text-gray-700">تاريخ الزيارة</label>
          <input
            type="date"
            id="visitDate"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498db]"
          />
        </div>
        <div>
          <label htmlFor="visitedUser" className="block mb-2 font-semibold text-gray-700">المستخدم الذي تمت زيارته</label>
          <select
            id="visitedUser"
            value={visitedUser}
            onChange={(e) => setVisitedUser(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498db] bg-white"
          >
            <option value="">اختر المستخدم</option>
            {CONTACTS.map(contact => (
              <option key={contact} value={contact}>{contact}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="visitNotes" className="block mb-2 font-semibold text-gray-700">ملاحظات الزيارة</label>
          <textarea
            id="visitNotes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3498db]"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full md:w-auto bg-[#3498db] text-white py-3 px-6 rounded-md font-semibold text-lg hover:bg-[#2980b9] transition-colors duration-300"
        >
          حفظ الزيارة
        </button>
      </form>
    </div>
  );
};

export default RecordVisitTab;
