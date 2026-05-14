import { useState } from 'react';
import Badge from '../components/Badge';
import { IconDots, IconSortAsc, IconX, IconSearch } from '../components/icons';
import { PIPELINE_ROWS, PIPELINE_COLUMNS } from '../constants/tableData';
import { PAGE_SIZE_OPTIONS, SALESPERSON_OPTIONS } from '../constants/options';
import { STATUS_BADGE_MAP } from '../constants/options';

const TABS = [
  { label: 'Total Pipeline', count: PIPELINE_ROWS.length },
  { label: 'Regular Customer', count: 0 },
];

const IcoCheck = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function Pipeline({ onNavigate }) {
  const [activeTab, setActiveTab] = useState(0);
  const [pageSize, setPageSize] = useState(15);
  const [search, setSearch] = useState('');
  const [salesperson, setSalesperson] = useState('');

  const filtered = PIPELINE_ROWS.filter(r =>
    r.customer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="bg-gradient-to-r from-[#0d6b6b] to-[#042e2e] px-8 py-6 rounded-2xl shadow-lg flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-white font-black text-2xl tracking-tight m-0">Pipeline</h1>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => onNavigate('create-pipeline')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            + Create Pipeline
          </button>
          <button onClick={() => onNavigate('create-call')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            + Create Call Entry
          </button>
          <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            Sample Template
          </button>
          <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            Import Data
          </button>
        </div>
      </div>

      <div className="card rounded-2xl shadow-sm border-gray-100">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 px-1 overflow-x-auto scrollbar-none">
          {TABS.map((tab, i) => (
            <button key={tab.label} onClick={() => setActiveTab(i)}
              className={`tab-btn flex-shrink-0 ${activeTab === i ? 'tab-btn-active' : 'tab-btn-inactive'}`}>
              {tab.label}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold leading-none
                ${activeTab === i ? 'text-crm-primary' : 'bg-gray-100 text-gray-500'}`}
                style={activeTab === i ? { backgroundColor: '#e6f4f4', color: '#0d6b6b' } : {}}>
                ({tab.count})
              </span>
            </button>
          ))}
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 flex-wrap">
          <div className="relative">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <IconSearch size={13} />
            </span>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search..."
              className="pl-8 pr-3 py-1.5 border border-gray-300 rounded text-xs bg-white text-gray-700 placeholder-gray-400 focus:outline-none w-36"
              onFocus={e => e.target.style.borderColor = '#0d6b6b'}
              onBlur={e => e.target.style.borderColor = '#d1d5db'} />
          </div>
          <input type="date" placeholder="From Date"
            className="px-3 py-1.5 border border-gray-300 rounded text-xs bg-white text-gray-500 focus:outline-none"
            onFocus={e => e.target.style.borderColor = '#0d6b6b'}
            onBlur={e => e.target.style.borderColor = '#d1d5db'} />
          <input type="date" placeholder="To Date"
            className="px-3 py-1.5 border border-gray-300 rounded text-xs bg-white text-gray-500 focus:outline-none"
            onFocus={e => e.target.style.borderColor = '#0d6b6b'}
            onBlur={e => e.target.style.borderColor = '#d1d5db'} />
          <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-white text-xs font-semibold transition-colors flex-shrink-0"
            style={{ backgroundColor: '#0d6b6b' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#0a5555'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0d6b6b'}>
            <IcoCheck /> Apply filter
          </button>
          <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded border border-gray-300 bg-white text-gray-600 text-xs font-medium hover:bg-gray-50 transition-colors flex-shrink-0">
            <IconX size={11} /> Clear Filters
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-1.5">
            <select value={salesperson} onChange={e => setSalesperson(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded text-xs bg-white text-gray-600 focus:outline-none cursor-pointer"
              style={{ minWidth: 160 }}
              onFocus={e => e.target.style.borderColor = '#0d6b6b'}
              onBlur={e => e.target.style.borderColor = '#d1d5db'}>
              <option value="">Assign Sales Person</option>
              {SALESPERSON_OPTIONS.map(s => <option key={s}>{s}</option>)}
            </select>
            <button className="px-3.5 py-1.5 rounded text-white text-xs font-semibold transition-colors flex-shrink-0"
              style={{ backgroundColor: '#0d6b6b' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#0a5555'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0d6b6b'}>
              Assign
            </button>
          </div>
        </div>

        {/* Records count */}
        <div className="px-4 py-2 border-b border-gray-200 bg-gray-50">
          <p className="text-xs text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> record{filtered.length !== 1 ? 's' : ''} of {filtered.length} record{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[900px]">
            <thead>
              <tr>
                <th className="table-th w-10">
                  <input type="checkbox" className="w-3.5 h-3.5 cursor-pointer" />
                </th>
                <th className="table-th w-12 text-center">Sr. No.</th>
                <th className="table-th w-10">Action</th>
                {PIPELINE_COLUMNS.map(col => (
                  <th key={col.key} className="table-th">
                    <span className="flex items-center gap-1">
                      {col.label}
                      {col.sortable && <span className="text-gray-400 cursor-pointer"><IconSortAsc size={11} /></span>}
                    </span>
                  </th>
                ))}
              </tr>
              <tr className="border-b border-gray-200">
                <td className="px-3 py-1.5" colSpan={3} />
                {PIPELINE_COLUMNS.map(col => (
                  <td key={col.key} className="px-3 py-1.5">
                    {col.key !== 'contacts' && (
                      <input
                        placeholder={
                          col.key === 'customer' ? 'Search Customer' :
                            col.key === 'updatedDate' ? 'Select Date Range' :
                              col.key === 'status' ? 'Search Status' :
                                col.key === 'address' ? 'Search Address' :
                                  col.key === 'createdBy' ? 'Search Created By Name' :
                                    col.key === 'salesperson' ? 'Search Salesperson' :
                                      'Filter'
                        }
                        className="w-full px-2 py-1 text-[11px] border border-gray-200 rounded bg-white text-gray-600 outline-none transition-colors placeholder-gray-400"
                        onFocus={e => e.target.style.borderColor = '#0d6b6b'}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    )}
                    {col.key === 'contacts' && (
                      <input placeholder="Search Contact"
                        className="w-full px-2 py-1 text-[11px] border border-gray-200 rounded bg-white text-gray-600 outline-none transition-colors placeholder-gray-400"
                        onFocus={e => e.target.style.borderColor = '#0d6b6b'}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                    )}
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, idx) => (
                <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-td">
                    <input type="checkbox" className="w-3.5 h-3.5 cursor-pointer" />
                  </td>
                  <td className="table-td text-center text-gray-500 text-xs tabular-nums">{idx + 1}</td>
                  <td className="table-td">
                    <button className="w-6 h-6 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 transition-colors"
                      onMouseEnter={e => e.currentTarget.style.borderColor = '#0d6b6b'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = '#d1d5db'}>
                      <IconDots size={13} />
                    </button>
                  </td>
                  <td className="table-td font-semibold text-gray-800 cursor-pointer hover:underline"
                    style={{ color: '#0d6b6b' }}
                    onClick={() => onNavigate('call-list')}
                  >{row.customer}</td>
                  <td className="table-td text-gray-600 tabular-nums text-xs">{row.updatedDate}</td>
                  <td className="table-td"><Badge label={row.status} statusMap={STATUS_BADGE_MAP} /></td>
                  <td className="table-td">
                    {row.contacts.map((c, ci) => (
                      <div key={ci} className="text-xs space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-gray-700">{c.name}</span>
                          <span className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded text-[10px]">{c.role}</span>
                        </div>
                        <p className="text-gray-500">{c.email}</p>
                        <p className="text-gray-500">{c.phone}</p>
                      </div>
                    ))}
                  </td>
                  <td className="table-td text-gray-600 text-xs max-w-[140px] truncate">{row.address}</td>
                  <td className="table-td text-gray-700 font-medium">{row.createdBy}</td>
                  <td className="table-td text-gray-700 font-medium">{row.salesperson}</td>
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
              className="px-2 py-1 border border-gray-300 rounded text-xs bg-white focus:outline-none"
              onFocus={e => e.target.style.borderColor = '#0d6b6b'}
              onBlur={e => e.target.style.borderColor = '#d1d5db'}>
              {PAGE_SIZE_OPTIONS.map(n => <option key={n}>{n}</option>)}
            </select>
            entries
          </div>
          <div className="flex items-center gap-1">
            <button className="page-btn text-xs px-3 w-auto min-w-[64px]">Previous</button>
            <button className="page-btn page-btn-active">1</button>
            <button className="page-btn text-xs px-3 w-auto min-w-[48px]">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
