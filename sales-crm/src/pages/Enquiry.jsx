import { useState } from 'react';
import { IconDots, IconSortAsc, IconX, IconPlus } from '../components/icons';
import { ENQUIRIES, ENQUIRY_COLUMNS } from '../constants/tableData';
import { ENQUIRY_STATUS_MAP, DEFAULT_BADGE, ENQUIRY_TABS, PAGE_SIZE_OPTIONS } from '../constants/options';

const STATS = [
  { label: 'Total Enquiries', value: 5, sub: 'All time',        color: '#0d6b6b' },
  { label: 'New',             value: 2, sub: 'Need assignment', color: '#3b82f6' },
  { label: 'Assigned',        value: 1, sub: 'In progress',     color: '#f59e0b' },
  { label: 'Quoted',          value: 1, sub: 'Quote sent',      color: '#7c3aed' },
];

function StatusBadge({ status }) {
  const s = ENQUIRY_STATUS_MAP[status] ?? DEFAULT_BADGE;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${s.bg} ${s.text} ${s.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.dot}`} />
      {status}
    </span>
  );
}

export default function Enquiry({ onNavigate }) {
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch]       = useState('');
  const [pageSize, setPageSize]   = useState(15);

  const filtered = ENQUIRIES.filter(e =>
    e.number.toLowerCase().includes(search.toLowerCase()) ||
    e.customer.toLowerCase().includes(search.toLowerCase()) ||
    e.destination.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#0d6b6b] to-[#042e2e] px-8 py-6 rounded-2xl shadow-lg flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-white font-black text-2xl tracking-tight m-0">Enquiries</h1>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => onNavigate && onNavigate('quotation')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            <IconPlus size={13} /> New Enquiry
          </button>
          <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            <IconX size={12} /> Clear Filters
          </button>
        </div>
      </div>

      <div className="space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STATS.map(s => (
          <div key={s.label} className="card p-4">
            <p className="text-xs text-gray-500 mb-2">{s.label}</p>
            <p className="text-2xl font-bold leading-none mb-1" style={{ color: s.color }}>{s.value}</p>
            <p className="text-[11px] text-gray-400">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Main card */}
      <div className="card">

        {/* Tabs + search */}
        <div className="flex items-center border-b border-gray-200 px-1 overflow-x-auto scrollbar-none">
          {ENQUIRY_TABS.map((tab, i) => (
            <button key={tab.id} onClick={() => setActiveTab(i)}
              className={`tab-btn flex-shrink-0 ${activeTab === i ? 'tab-btn-active' : 'tab-btn-inactive'}`}>
              {tab.label}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold leading-none
                ${activeTab === i ? '' : 'bg-gray-100 text-gray-500'}`}
                style={activeTab === i ? { backgroundColor: '#e6f4f4', color: '#0d6b6b' } : {}}>
                ({tab.count})
              </span>
            </button>
          ))}
        </div>

        {/* Records bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 bg-gray-50">
          <p className="text-xs text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> of{' '}
            <span className="font-semibold text-gray-700">{ENQUIRIES.length}</span> enquiries
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[900px]">
            <thead>
              <tr>
                <th className="table-th w-10"><input type="checkbox" className="w-3.5 h-3.5 cursor-pointer cursor-pointer" /></th>
                <th className="table-th w-10 text-center">#</th>
                <th className="table-th w-10" />
                {ENQUIRY_COLUMNS.map(col => (
                  <th key={col.key} className="table-th">
                    <span className="flex items-center gap-1">
                      {col.label}
                      {col.sortable && <span className="text-gray-300"><IconSortAsc size={10} /></span>}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, idx) => (
                <tr key={row.id} className="hover:bg-gray-50/80 transition-colors cursor-pointer">
                  <td className="table-td"><input type="checkbox" className="w-3.5 h-3.5 cursor-pointer cursor-pointer" /></td>
                  <td className="table-td text-center text-gray-400 tabular-nums text-xs">{idx + 1}</td>
                  <td className="table-td">
                    <button className="w-6 h-6 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600 transition-colors">
                      <IconDots size={13} />
                    </button>
                  </td>
                  <td className="table-td">
                    <span className="font-semibold text-sm hover:underline">{row.number}</span>
                  </td>
                  <td className="table-td font-medium text-gray-800">{row.customer}</td>
                  <td className="table-td">
                    <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: '#e6f4f4', color: '#0d6b6b' }}>{row.service}</span>
                  </td>
                  <td className="table-td text-gray-500 text-xs">{row.origin}</td>
                  <td className="table-td text-gray-500 text-xs">{row.destination}</td>
                  <td className="table-td text-gray-500 text-xs">{row.commodity}</td>
                  <td className="table-td text-gray-500 text-xs">{row.weight}</td>
                  <td className="table-td text-gray-400 tabular-nums text-xs">{row.date}</td>
                  <td className="table-td"><StatusBadge status={row.status} /></td>
                  <td className="table-td text-gray-600 text-xs font-medium">{row.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            Show
            <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))}
              className="px-2 py-1 border border-gray-300 rounded text-xs bg-white focus:outline-none">
              {PAGE_SIZE_OPTIONS.map(n => <option key={n}>{n}</option>)}
            </select>
            entries
          </div>
          <div className="flex items-center gap-1">
            <button className="page-btn text-xs px-3 w-auto min-w-[48px]">Prev</button>
            <button className="page-btn page-btn-active">1</button>
            <button className="page-btn text-xs px-3 w-auto min-w-[48px]">Next</button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
