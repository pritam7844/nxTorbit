import { useState } from 'react';
import {
  CALL_MODE_OPTIONS, CALL_STATUS_OPTIONS,
  FREQUENCY_OPTIONS, COMMODITY_OPTIONS, FOLLOWUP_ACTION_OPTIONS,
} from '../constants/options';
import { IconArrowLeft, IconSave, IconX, IconHistory, IconFile, IconPlus } from '../components/icons';

function Field({ label, required, children, className = '' }) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-xs font-medium text-gray-600 mb-1">
          {label}{required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      {children}
    </div>
  );
}

function Select({ options, placeholder = 'Select…', value, onChange, className = '' }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`input-base w-full cursor-pointer ${className}`}
      onFocus={e => e.target.style.borderColor = '#0d6b6b'}
      onBlur={e => e.target.style.borderColor = '#d1d5db'}
    >
      <option value="">{placeholder}</option>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  );
}

function Input({ ...props }) {
  return (
    <input
      {...props}
      className={`input-base w-full ${props.className ?? ''}`}
      onFocus={e => e.target.style.borderColor = '#0d6b6b'}
      onBlur={e => e.target.style.borderColor = '#d1d5db'}
    />
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CreateCallEntry({ onNavigate }) {
  const [contacts, setContacts] = useState([{ id: 1 }]);
  const [followup, setFollowup] = useState('Yes');

  const addContact    = () => setContacts(p => [...p, { id: Date.now() }]);
  const removeContact = (id) => setContacts(p => p.filter(c => c.id !== id));

  return (
    <div className="space-y-6 pb-20">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#0d6b6b] to-[#042e2e] px-8 py-6 rounded-2xl shadow-lg flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-white font-black text-2xl tracking-tight m-0">Create Call Entry</h1>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            <IconHistory size={13} />
            Call History
          </button>
          <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all uppercase tracking-widest">
            <IconFile size={13} />
            Quotation History
          </button>
        </div>
      </div>

      {/* Form content */}
      <div className="space-y-6">

        {/* Customer Details */}
        <div className="card">
          <div className="px-5 py-3 border-b border-gray-200">
            <h2 className="text-sm font-bold text-gray-800">Customer Details</h2>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
              <Field label="Call Entry Number">
                <Input placeholder="Auto-generated" disabled className="bg-gray-50 text-gray-400 cursor-not-allowed" />
              </Field>
              <Field label="Customer Name" required>
                <Select options={['Yuvaan Techno', 'Nirav Technologies', 'Global Exports Ltd']} placeholder="Select customer…" />
              </Field>
              <Field label="Call Mode" required>
                <Select options={CALL_MODE_OPTIONS} />
              </Field>
              <Field label="Call Date" required>
                <Input type="date" />
              </Field>
              <Field label="Call Start Time" required>
                <Input type="time" />
              </Field>
              <Field label="Call End Time" required>
                <Input type="time" />
              </Field>
            </div>

            <div className="mb-3">
              <button
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded border border-dashed transition-colors"
                style={{ color: '#0d6b6b', borderColor: '#0d6b6b', backgroundColor: '#f0f9f9' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e6f4f4'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#f0f9f9'}
              >
                <IconPlus size={13} /> Add Customer
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Field label="Call Status" required>
                <Select options={CALL_STATUS_OPTIONS} />
              </Field>
              <Field label="Customer Type">
                <Input placeholder="New" disabled className="bg-gray-50 text-gray-400 cursor-not-allowed" />
              </Field>
              <Field label="Frequency">
                <Select options={FREQUENCY_OPTIONS} />
              </Field>
              <Field label="No of Shipments">
                <Input type="number" placeholder="0" min="0" />
              </Field>
              <Field label="Commodity">
                <Select options={COMMODITY_OPTIONS} />
              </Field>
              <Field label="Customer Overall Potential">
                <div className="flex">
                  <Input type="number" placeholder="0.00" className="rounded-r-none flex-1" />
                  <span className="flex items-center px-2 py-1.5 border border-l-0 border-gray-300 bg-gray-50 text-xs text-gray-500 rounded-r">INR</span>
                </div>
              </Field>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Alisped India Potential">
                <div className="flex">
                  <Input placeholder="0.00" className="rounded-r-none flex-1" />
                  <span className="flex items-center px-2 py-1.5 border border-l-0 border-gray-300 bg-gray-50 text-xs text-gray-500 rounded-r">INR</span>
                </div>
              </Field>
              <Field label="Note">
                <Input placeholder="Note" />
              </Field>
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div className="card">
          <div className="px-5 py-3 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-sm font-bold text-gray-800">Contact Details</h2>
            <button
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded border border-dashed transition-colors"
              style={{ color: '#0d6b6b', borderColor: '#0d6b6b', backgroundColor: '#f0f9f9' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e6f4f4'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#f0f9f9'}
              onClick={addContact}
            >
              <IconPlus size={13} /> Add More Contacts
            </button>
          </div>
          <div className="p-5 space-y-3">
            {contacts.map((c, i) => (
              <div key={c.id} className="flex items-start gap-3">
                <input type="checkbox" defaultChecked className="mt-2 w-3.5 h-3.5 cursor-pointer flex-shrink-0" />
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3">
                  <Field label="Contact Person" required>
                    <Input placeholder="Contact Person" />
                  </Field>
                  <Field label="Mobile Number" required>
                    <Input placeholder="Mobile Number" type="tel" />
                  </Field>
                  <Field label="Email" required>
                    <Input placeholder="Email" type="email" />
                  </Field>
                  <Field label="Designation" required>
                    <Input placeholder="Designation" />
                  </Field>
                </div>
                {contacts.length > 1 && (
                  <button
                    onClick={() => removeContact(c.id)}
                    className="mt-6 p-1 rounded text-red-400 hover:bg-red-50 transition-colors flex-shrink-0"
                  >
                    <IconX size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Follow Up Call */}
        <div className="card">
          <div className="px-5 py-3 border-b border-gray-200">
            <h2 className="text-sm font-bold text-gray-800">Follow Up Call</h2>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Field label="Followup" required>
                <select
                  value={followup}
                  onChange={e => setFollowup(e.target.value)}
                  className="input-base w-full cursor-pointer"
                  onFocus={e => e.target.style.borderColor = '#0d6b6b'}
                  onBlur={e => e.target.style.borderColor = '#d1d5db'}
                >
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </Field>
              {followup === 'Yes' && (
                <>
                  <Field label="Follow Up Date" required>
                    <Input type="date" />
                  </Field>
                  <Field label="Follow Up Action" required>
                    <Select options={FOLLOWUP_ACTION_OPTIONS} />
                  </Field>
                  <Field label="Call Summary">
                    <Input placeholder="Brief summary…" />
                  </Field>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="px-5 py-3 bg-white border-t border-gray-200 flex items-center gap-3">
        <button
          onClick={() => onNavigate('call-list')}
          className="btn-outline gap-1.5"
        >
          <IconArrowLeft size={14} />
          Back
        </button>
        <button
          onClick={() => onNavigate('call-list')}
          className="btn-outline gap-1.5"
        >
          <IconX size={14} />
          Cancel
        </button>
        <div className="flex-1" />
        <button
          className="btn-primary"
          onClick={() => onNavigate('call-list')}
        >
          <IconSave size={14} />
          Save &amp; Continue
        </button>
      </div>
    </div>
  );
}
