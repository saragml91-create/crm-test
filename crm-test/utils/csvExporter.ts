
import { Visit } from '../types';

const downloadCSV = (csvContent: string, filename: string) => {
    const bom = '\uFEFF'; // BOM for UTF-8
    const blob = new Blob([bom + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

const escapeCSV = (value: string | undefined | null): string => {
    if (value === undefined || value === null) return '';
    const str = String(value);
    // If the value contains a comma, newline, or double quote, enclose it in double quotes.
    if (str.includes(',') || str.includes('\n') || str.includes('"')) {
        // Also, escape any existing double quotes by doubling them up.
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
};


export const exportMyVisitsToCSV = (myVisits: Visit[], currentUser: string) => {
    if (myVisits.length === 0) {
        alert('لا توجد زيارات لتصديرها');
        return;
    }
    
    let csvContent = "تاريخ الزيارة,المستخدم الذي تمت زيارته,ملاحظات\n";
    
    myVisits.forEach(visit => {
        const row = [
            visit.date,
            visit.visitedUser,
            escapeCSV(visit.notes)
        ];
        csvContent += row.join(',') + '\n';
    });
    
    downloadCSV(csvContent, `زيارات_${currentUser}_${new Date().toISOString().split('T')[0]}.csv`);
};

export const exportAllVisitsToCSV = (visits: Visit[]) => {
    if (visits.length === 0) {
        alert('لا توجد زيارات لتصديرها');
        return;
    }
    
    let csvContent = "المستخدم,المستخدم الذي تمت زيارته,تاريخ الزيارة,ملاحظات\n";
    
    visits.forEach(visit => {
        const row = [
            visit.user,
            visit.visitedUser,
            visit.date,
            escapeCSV(visit.notes)
        ];
        csvContent += row.join(',') + '\n';
    });
    
    downloadCSV(csvContent, `جميع_الزيارات_${new Date().toISOString().split('T')[0]}.csv`);
};
