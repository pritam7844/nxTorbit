import { useState } from 'react';
import { IconDots, IconSortAsc, IconX } from '../components/icons';
import { SHIPMENTS, SHIPMENT_COLUMNS } from '../constants/tableData';
import { SHIPMENT_STATUS_MAP, DEFAULT_BADGE, SHIPMENT_TABS, PAGE_SIZE_OPTIONS } from '../constants/options';

const STATS = [
  { label: 'Total Shipments', value: 5, sub: 'All active',      accent: 'font-bold', border: 'border-l-4' },
  { label: 'In Transit',      value: 1, sub: 'En route',        accent: 'text-violet-700',  border: 'border-l-4 border-violet-500'  },
  { label: 'Booked',          value: 2, sub: 'Awaiting pickup', accent: 'text-blue-700',    border: 'border-l-4 border-blue-500'    },
  { label: 'Delayed',         value: 1, sub: 'Needs attention', accent: 'text-red-700',     border: 'border-l-4 border-red-500'     },
];

function StatusBadge({ status }) {
  const s = SHIPMENT_STATUS_MAP[status] ?? DEFAULT_BADGE;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${s.bg} ${s.text} ${s.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {status}
    </span>
  );
}

const MODE_ICON = { Air: '✈', Sea: '🚢', Land: '🚛' };

export default function Shipment() {
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch]       = useState('');
  const [pageSize, setPageSize]   = useState(15);

  const filtered = SHIPMENTS.filter(s =>
    s.number.toLowerCase().includes(search.toLowerCase()) ||
    s.customer.toLowerCase().includes(search.toLowerCase()) ||
    s.awb.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5 max-w-[1400px]">

      {/* Banner */}
      <div className="page-banner">
        <div>
          <h1 className="text-white font-bold text-xl">Shipments</h1>
          <p className="text-white/70 text-sm mt-0.5">Track active shipments, AWB numbers and delivery status</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white font-bold text-sm font-semibold hover:text-xs transition-colors">
            + New Shipment
          </button>
          <button className="btn-ghost-white"><IconX size={12} /> Clear Filters</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STATS.map(s => (
          <div key={s.label} className={`bg-white rounded-xl p-4 ${s.border} border border-gray-100 shadow-sm`}>
            <p className="text-xs text-gray-500 mb-2">{s.label}</p>
            <p className={`text-2xl font-bold ${s.accent} leading-none mb-1`}>{s.value}</p>
            <p className="text-[10px] text-gray-400">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Main card */}
      <div className="card">

        {/* Tabs + search */}
        <div className="flex items-center border-b border-gray-100 px-4">
          <div className="flex overflow-x-auto scrollbar-none flex-1 min-w-0">
            {SHIPMENT_TABS.map((tab, i) => (
              <button key={tab.id} onClick={() => setActiveTab(i)}
                className={`tab-btn flex-shrink-0 ${activeTab === i ? 'tab-btn-active' : 'tab-btn-inactive'}`}>
                {tab.label}
                <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${activeTab === i ? 'bg-gray-100 font-bold' : 'bg-gray-100 text-gray-400'}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
          <div className="relative py-2.5 flex-shrink-0 ml-2">
            <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…"
              className="input-base pl-7 py-1.5 text-xs w-32 sm:w-44" />
          </div>
        </div>

        {/* Records bar */}
        <div className="px-4 py-2.5 border-b border-gray-100 bg-gray-50/60">
          <p className="text-xs text-gray-400">
            Showing <span className="font-semibold text-gray-600">{filtered.length}</span> shipments
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[900px]">
            <thead>
              <tr>
                <th className="table-th w-10"><input type="checkbox" className="w-3.5 h-3.5 accent-primary-700 cursor-pointer" /></th>
                <th className="table-th w-10 text-center">#</th>
                <th className="table-th w-10" />
                {SHIPMENT_COLUMNS.map(col => (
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
                  <td className="table-td"><input type="checkbox" className="w-3.5 h-3.5 accent-primary-700 cursor-pointer" /></td>
                  <td className="table-td text-center text-gray-400 tabular-nums text-xs">{idx + 1}</td>
                  <td className="table-td">
                    <button className="w-6 h-6 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600 transition-colors">
                      <IconDots size={13} />
                    </button>
                  </td>
                  <td className="table-td">
                    <span className="font-semibold font-semibold text-sm hover:underline">{row.number}</span>
                  </td>
                  <td className="table-td">
                    <span className="text-xs text-gray-500 hover:underline cursor-pointer">{row.bookingNo}</span>
                  </td>
                  <td className="table-td font-medium text-gray-800">{row.customer}</td>
                  <td className="table-td text-gray-500 text-xs max-w-[110px] truncate">{row.origin}</td>
                  <td className="table-td text-gray-500 text-xs max-w-[110px] truncate">{row.destination}</td>
                  <td className="table-td">
                    <span className="flex items-center gap-1 text-xs font-medium text-gray-600">
                      <span>{MODE_ICON[row.mode] ?? '📦'}</span>{row.mode}
                    </span>
                  </td>
                  <td className="table-td font-mono text-xs text-gray-600 font-semibold">{row.awb}</td>
                  <td className="table-td text-gray-400 tabular-nums text-xs">{row.etd}</td>
                  <td className="table-td text-gray-400 tabular-nums text-xs">{row.eta}</td>
                  <td className="table-td text-gray-500 text-xs">{row.weight}</td>
                  <td className="table-td"><StatusBadge status={row.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            Show
            <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))} className="input-base w-14 py-1 px-2 text-xs">
              {PAGE_SIZE_OPTIONS.map(n => <option key={n}>{n}</option>)}
            </select>
            entries
          </div>
          <div className="flex items-center gap-1">
            <button className="page-btn text-xs px-3 w-auto">Prev</button>
            <button className="page-btn page-btn-active">1</button>
            <button className="page-btn text-xs px-3 w-auto">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
