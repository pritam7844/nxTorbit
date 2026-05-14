import { useState } from 'react';
import Badge from '../components/Badge';
import { IconArrowLeft, IconX } from '../components/icons';
import { CALL_HISTORY } from '../constants/tableData';

function ReadField({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500 mb-1">{label}</p>
      <p className="px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded min-h-[34px]">
        {value || <span className="text-gray-300">—</span>}
      </p>
    </div>
  );
}

const ENTRY = {
  number: 'CEMUM26050009', customer: 'Yuvaan Techno', callMode: 'Visit',
  callDate: '01-05-2026', startTime: '8:30 AM', endTime: '10:31 AM',
  callStatus: 'Interested', customerType: 'New', frequency: '', shipments: '',
  potential: '', note: '',
  contact: { name: 'Yuvaan', mobile: '98790889080', email: 'yuvaan@gmail.com', designation: 'Manager' },
  followup: 'Yes', followUpDate: '15-05-2026', followUpAction: 'Callback', summary: 'Hi',
};

export default function ViewCallEntry({ onNavigate }) {
  const [historyOpen, setHistoryOpen] = useState(true);

  return (
    <div className="space-y-6 flex flex-col h-full">
      {/* Page header */}
      <div className="bg-gradient-to-r from-[#0d6b6b] to-[#042e2e] px-8 py-6 rounded-2xl shadow-lg flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-white font-black text-2xl tracking-tight m-0">View Call Entry</h1>
        <div className="flex gap-2">
           <button onClick={() => setHistoryOpen(!historyOpen)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            {historyOpen ? 'Hide History' : 'Show History'}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden gap-6">
        {/* Main form */}
        <div className="flex-1 overflow-y-auto space-y-6 pb-20 min-w-0">

          {/* Customer Details */}
          <div className="card">
            <div className="px-5 py-3 border-b border-gray-200">
              <h2 className="text-sm font-bold text-gray-800">Customer Details</h2>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
                <ReadField label="Call Entry Number *" value={ENTRY.number} />
                <ReadField label="Customer Name *"     value={ENTRY.customer} />
                <ReadField label="Call Mode *"         value={ENTRY.callMode} />
                <ReadField label="Call Date *"         value={ENTRY.callDate} />
                <ReadField label="Call Status *"       value={ENTRY.callStatus} />
                <ReadField label="Customer Type"       value={ENTRY.customerType} />
                <ReadField label="Frequency"           value={ENTRY.frequency} />
                <ReadField label="No of Shipments"     value={ENTRY.shipments} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ReadField label="Alisped India P... Potential" value={ENTRY.potential} />
                <ReadField label="Note" value={ENTRY.note} />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="card">
            <div className="px-5 py-3 border-b border-gray-200">
              <h2 className="text-sm font-bold text-gray-800">Contact Details</h2>
            </div>
            <div className="p-5">
              <div className="flex items-start gap-3">
                <input type="checkbox" checked readOnly className="mt-1.5 w-3.5 h-3.5 cursor-pointer flex-shrink-0" />
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <ReadField label="Contact Person *"  value={ENTRY.contact.name} />
                  <ReadField label="Mobile Number *"   value={ENTRY.contact.mobile} />
                  <ReadField label="Email *"           value={ENTRY.contact.email} />
                  <ReadField label="Designation *"     value={ENTRY.contact.designation} />
                </div>
              </div>
            </div>
          </div>

          {/* Follow Up Call */}
          <div className="card">
            <div className="px-5 py-3 border-b border-gray-200">
              <h2 className="text-sm font-bold text-gray-800">Follow Up Call</h2>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <ReadField label="Followup *"         value={ENTRY.followup} />
                <ReadField label="Follow Up Date *"   value={ENTRY.followUpDate} />
                <ReadField label="Follow Up Action *" value={ENTRY.followUpAction} />
              </div>
            </div>
          </div>

          {/* Back button */}
          <div className="pb-4">
            <button onClick={() => onNavigate('call-list')} className="btn-outline gap-1.5">
              <IconArrowLeft size={14} /> Back
            </button>
          </div>
        </div>

        {/* Call History Panel */}
        {historyOpen && (
          <aside className="w-80 flex-shrink-0 border border-gray-100 bg-white flex flex-col rounded-2xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200"
              style={{ backgroundColor: '#0d6b6b' }}>
              <h2 className="text-white font-bold text-sm tracking-widest uppercase">Call History</h2>
              <button onClick={() => setHistoryOpen(false)}
                className="text-white/60 hover:text-white transition-colors">
                <IconX size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Total calls */}
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">TOTAL CALLS: {CALL_HISTORY.length}</p>
              </div>

              {/* Date chips */}
              <div>
                <p className="text-xs text-gray-500 font-medium mb-2">Call Dates:</p>
                <div className="flex flex-wrap gap-1.5">
                  {CALL_HISTORY.map((h, i) => (
                    <span key={i}
                      className="px-2.5 py-1 text-white text-[11px] font-medium rounded"
                      style={{ backgroundColor: '#0d6b6b' }}>
                      {h.date}
                    </span>
                  ))}
                </div>
              </div>

              {/* History entries */}
              {CALL_HISTORY.map((h, i) => (
                <div key={i} className="border border-gray-200 rounded p-3 space-y-2 text-xs">
                  <p>
                    <span className="font-semibold" style={{ color: '#0d6b6b' }}>Call Date Time: </span>
                    <span className="text-gray-600">{h.date} | {h.time}</span>
                  </p>
                  <div className="space-y-1 text-xs">
                    <p className="font-semibold text-gray-700">Contact Details:</p>
                    {h.contacts.map((c, ci) => (
                      <div key={ci} className="pl-2 space-y-0.5">
                        <p className="font-medium text-gray-700">{c.name} <span className="text-gray-400 font-normal">({c.role})</span></p>
                        <p className="text-gray-500">✉ {c.email} | ☎ {c.phone}</p>
                      </div>
                    ))}
                  </div>
                  <p>
                    <span className="font-semibold" style={{ color: '#0d6b6b' }}>Call Mode: </span>
                    <span className="text-gray-600">{h.mode}</span>
                  </p>
                  <p>
                    <span className="font-semibold" style={{ color: '#0d6b6b' }}>Call Status: </span>
                    <span className="text-gray-600">{h.callStatus}</span>
                  </p>
                  <p>
                    <span className="font-semibold" style={{ color: '#0d6b6b' }}>Follow-up Action: </span>
                    <span className="text-gray-600">{h.followupAction}</span>
                    <span className="mx-2 text-gray-300">|</span>
                    <span className="font-semibold" style={{ color: '#0d6b6b' }}>Follow-up Date: </span>
                    <span className="text-gray-600">{h.followupDate}</span>
                  </p>
                  {h.summary && (
                    <p>
                      <span className="font-semibold" style={{ color: '#0d6b6b' }}>Call Summary: </span>
                      <span className="text-gray-600">{h.summary}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
