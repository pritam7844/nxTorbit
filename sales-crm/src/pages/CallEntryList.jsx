import { useState } from 'react';
import Badge from '../components/Badge';
import { IconDots, IconSortAsc, IconX, IconSearch } from '../components/icons';
import { CALL_ENTRIES, CALL_ENTRY_COLUMNS } from '../constants/tableData';
import { CALL_ENTRY_TABS, PAGE_SIZE_OPTIONS } from '../constants/options';

const IcoPhone = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
  </svg>
);
const IcoEnquiry = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const IcoQuotation = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const TAB_ICONS = [IcoPhone, IcoEnquiry, IcoQuotation];

export default function CallEntryList({ onNavigate }) {
  const [activeTab, setActiveTab]   = useState(0);
  const [selected, setSelected]     = useState([]);
  const [pageSize, setPageSize]     = useState(15);
  const [activePage, setActivePage] = useState(1);

  const filtered   = CALL_ENTRIES;
  const allChecked = selected.length === filtered.length && filtered.length > 0;
  const toggleAll  = () => setSelected(allChecked ? [] : filtered.map(e => e.id));
  const toggleRow  = (id) => setSelected(s => s.includes(id) ? s.filter(i => i !== id) : [...s, id]);

  return (
    <div className="space-y-6">
      {/* Page header banner */}
      <div className="bg-gradient-to-r from-[#0d6b6b] to-[#042e2e] px-8 py-6 rounded-2xl shadow-lg flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-white font-black text-2xl tracking-tight m-0">Sales Organizer</h1>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => onNavigate('create-call')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest"
          >
            <span className="text-base leading-none">+</span>
            Create Call Entry
          </button>
          <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            <IconX size={12} />
            Clear Filters
          </button>
        </div>
      </div>

      {/* White card */}
      <div className="card">

        {/* Tabs */}
        <div className="flex items-center border-b border-gray-200 px-1 overflow-x-auto scrollbar-none">
          {CALL_ENTRY_TABS.map((tab, i) => {
            const Icon = TAB_ICONS[i];
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(i)}
                className={`tab-btn flex-shrink-0 ${activeTab === i ? 'tab-btn-active' : 'tab-btn-inactive'}`}
              >
                {Icon && <Icon />}
                {tab.label}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold leading-none
                  ${activeTab === i ? 'bg-crm-light text-crm-primary' : 'bg-gray-100 text-gray-500'}`}
                  style={activeTab === i ? { backgroundColor: '#e6f4f4', color: '#0d6b6b' } : {}}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Records count row */}
        <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200">
          <p className="text-xs text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> of{' '}
            <span className="font-semibold text-gray-700">{CALL_ENTRIES.length}</span> records
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[900px]">
            <thead>
              <tr>
                <th className="table-th w-10">
                  <input type="checkbox" checked={allChecked} onChange={toggleAll}
                    className="w-3.5 h-3.5 cursor-pointer rounded" />
                </th>
                <th className="table-th w-12 text-center">Sr. No.</th>
                <th className="table-th w-10">Action</th>
                {CALL_ENTRY_COLUMNS.map(col => (
                  <th key={col.key} className="table-th">
                    <span className="flex items-center gap-1">
                      {col.label}
                      {col.sortable && (
                        <span className="text-gray-400 cursor-pointer hover:text-gray-600">
                          <IconSortAsc size={11} />
                        </span>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
              {/* Column filters */}
              <tr className="border-b border-gray-200">
                <td className="px-3 py-1.5" />
                <td className="px-3 py-1.5" />
                <td className="px-3 py-1.5" />
                {CALL_ENTRY_COLUMNS.map(col => (
                  <td key={col.key} className="px-3 py-1.5">
                    <input
                      placeholder={
                        col.key === 'number'   ? 'Search Call Entry No' :
                        col.key === 'customer' ? 'Search Customer' :
                        col.key === 'callDate' || col.key === 'followUpDate' || col.key === 'lastModified'
                          ? 'Select Date Range' :
                        col.key === 'followUpAction' ? 'Search Action' :
                        col.key === 'status' ? 'Search Status' :
                        col.key === 'createdBy' ? 'Search Creator' :
                        'Search'
                      }
                      className="w-full px-2 py-1 text-[11px] border border-gray-200 rounded bg-white text-gray-600 outline-none focus:border-crm-primary transition-colors placeholder-gray-400"
                      style={{ '--tw-ring-color': '#0d6b6b' }}
                      onFocus={e => e.target.style.borderColor = '#0d6b6b'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, idx) => (
                <tr
                  key={row.id}
                  className={`hover:bg-gray-50 transition-colors ${selected.includes(row.id) ? 'bg-blue-50/40' : ''}`}
                >
                  <td className="table-td">
                    <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)}
                      className="w-3.5 h-3.5 cursor-pointer rounded" />
                  </td>
                  <td className="table-td text-center text-gray-500 text-xs tabular-nums">{idx + 1}</td>
                  <td className="table-td">
                    <button className="w-6 h-6 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:border-crm-primary transition-colors"
                      style={{ '--hover-border': '#0d6b6b' }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = '#0d6b6b'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = '#d1d5db'}
                    >
                      <IconDots size={13} />
                    </button>
                  </td>
                  <td className="table-td">
                    <button
                      onClick={() => onNavigate('view-call')}
                      className="font-semibold hover:underline text-sm"
                      style={{ color: '#0d6b6b' }}
                    >
                      {row.number}
                    </button>
                  </td>
                  <td className="table-td font-medium text-gray-800">{row.customer}</td>
                  <td className="table-td text-gray-600 tabular-nums text-xs">{row.callDate}</td>
                  <td className="table-td text-gray-600 tabular-nums text-xs">{row.followUpDate}</td>
                  <td className="table-td text-gray-700 text-xs">{row.followUpAction}</td>
                  <td className="table-td"><Badge label={row.status} /></td>
                  <td className="table-td text-gray-600 tabular-nums text-xs">{row.lastModified}</td>
                  <td className="table-td text-gray-700">{row.createdBy}</td>
                  <td className="table-td text-gray-600">{row.branch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            Show
            <select
              value={pageSize}
              onChange={e => setPageSize(Number(e.target.value))}
              className="px-2 py-1 border border-gray-300 rounded text-xs bg-white focus:outline-none"
              onFocus={e => e.target.style.borderColor = '#0d6b6b'}
              onBlur={e => e.target.style.borderColor = '#d1d5db'}
            >
              {PAGE_SIZE_OPTIONS.map(n => <option key={n}>{n}</option>)}
            </select>
            entries
          </div>
          <div className="flex items-center gap-1">
            <button className="page-btn text-xs px-3 w-auto min-w-[64px]">Previous</button>
            <button onClick={() => setActivePage(1)} className={`page-btn ${activePage === 1 ? 'page-btn-active' : ''}`}>1</button>
            <button className="page-btn text-xs px-3 w-auto min-w-[48px]">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
