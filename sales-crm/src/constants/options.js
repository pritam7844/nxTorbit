// ── Call Entry status badges ───────────────────────────────────────────────────
export const STATUS_BADGE_MAP = {
  'Pending With Followup': { bg: 'bg-violet-100',  text: 'text-violet-700',  border: 'border-violet-200',  dot: 'bg-violet-500'  },
  'Interested':            { bg: 'bg-teal-100',    text: 'text-teal-700',    border: 'border-teal-200',    dot: 'bg-teal-500'    },
  'Converted':             { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  'Not Interested':        { bg: 'bg-red-100',     text: 'text-red-700',     border: 'border-red-200',     dot: 'bg-red-500'     },
  'No Call Entry':         { bg: 'bg-orange-100',  text: 'text-orange-700',  border: 'border-orange-200',  dot: 'bg-orange-500'  },
};

export const DEFAULT_BADGE = { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', dot: 'bg-gray-400' };

// ── Booking status badges ─────────────────────────────────────────────────────
export const BOOKING_STATUS_MAP = {
  'Confirmed':  { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  'Pending':    { bg: 'bg-amber-100',   text: 'text-amber-700',   border: 'border-amber-200',   dot: 'bg-amber-500'   },
  'Cancelled':  { bg: 'bg-red-100',     text: 'text-red-700',     border: 'border-red-200',     dot: 'bg-red-500'     },
  'In Transit': { bg: 'bg-blue-100',    text: 'text-blue-700',    border: 'border-blue-200',    dot: 'bg-blue-500'    },
};

// ── Shipment status badges ────────────────────────────────────────────────────
export const SHIPMENT_STATUS_MAP = {
  'Booked':     { bg: 'bg-blue-100',    text: 'text-blue-700',    border: 'border-blue-200',    dot: 'bg-blue-500'    },
  'In Transit': { bg: 'bg-violet-100',  text: 'text-violet-700',  border: 'border-violet-200',  dot: 'bg-violet-500'  },
  'Delivered':  { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  'Delayed':    { bg: 'bg-red-100',     text: 'text-red-700',     border: 'border-red-200',     dot: 'bg-red-500'     },
};

// ── Enquiry status badges ─────────────────────────────────────────────────────
export const ENQUIRY_STATUS_MAP = {
  'New':      { bg: 'bg-blue-100',    text: 'text-blue-700',    border: 'border-blue-200',    dot: 'bg-blue-500'    },
  'Assigned': { bg: 'bg-amber-100',   text: 'text-amber-700',   border: 'border-amber-200',   dot: 'bg-amber-500'   },
  'Quoted':   { bg: 'bg-violet-100',  text: 'text-violet-700',  border: 'border-violet-200',  dot: 'bg-violet-500'  },
  'Closed':   { bg: 'bg-gray-100',    text: 'text-gray-600',    border: 'border-gray-200',    dot: 'bg-gray-400'    },
};

// ── Quotation status badges ───────────────────────────────────────────────────
export const QUOTATION_STATUS_MAP = {
  'Draft':    { bg: 'bg-gray-100',    text: 'text-gray-600',    border: 'border-gray-200',    dot: 'bg-gray-400'    },
  'Sent':     { bg: 'bg-blue-100',    text: 'text-blue-700',    border: 'border-blue-200',    dot: 'bg-blue-500'    },
  'Accepted': { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  'Rejected': { bg: 'bg-red-100',     text: 'text-red-700',     border: 'border-red-200',     dot: 'bg-red-500'     },
};

// ── Dropdown options ───────────────────────────────────────────────────────────
export const CALL_MODE_OPTIONS       = ['Visit', 'Phone Call', 'Video Call', 'Email'];
export const CALL_STATUS_OPTIONS     = ['Interested', 'Not Interested', 'Callback', 'Converted'];
export const FREQUENCY_OPTIONS       = ['Daily', 'Weekly', 'Monthly', 'Quarterly'];
export const COMMODITY_OPTIONS       = ['Electronics', 'Textile', 'Machinery', 'Chemicals', 'Food & Beverages', 'Pharmaceuticals', 'Automotive Parts'];
export const FOLLOWUP_ACTION_OPTIONS = ['Callback', 'Visit', 'Meeting', 'Email', 'WhatsApp'];
export const CATEGORY_OPTIONS        = ['Sales Organizer', 'Booking', 'Shipment', 'Enquiry', 'Quotation', 'Report'];
export const PAGE_SIZE_OPTIONS       = [15, 25, 50, 100];
export const SHIPPING_MODE_OPTIONS   = ['Air Freight', 'Sea Freight', 'Land Freight', 'Courier'];
export const SERVICE_TYPE_OPTIONS    = ['Import', 'Export', 'Cross Trade', 'Domestic'];
export const INCOTERM_OPTIONS        = ['EXW', 'FOB', 'CIF', 'DAP', 'DDP', 'FCA'];
export const PORT_OPTIONS            = ['JNPT Mumbai', 'Chennai Port', 'Mundra Port', 'Kolkata Port', 'Delhi ICD', 'Pune ICD'];
export const SALESPERSON_OPTIONS     = ['Kedar Shetgaonkar', 'Priya Mehta', 'Ravi Kulkarni'];

// ── Tab configs ────────────────────────────────────────────────────────────────
export const CALL_ENTRY_TABS = [
  { id: 'call',      label: 'Call Entry', count: 6 },
  { id: 'enquiry',   label: 'Enquiry',    count: 5 },
  { id: 'quotation', label: 'Quotation',  count: 5 },
];

export const BOOKING_TABS = [
  { id: 'all', label: 'All',         count: 6 },
  { id: 'air', label: 'Air Freight', count: 4 },
  { id: 'sea', label: 'Sea Freight', count: 2 },
];

export const SHIPMENT_TABS = [
  { id: 'all',       label: 'All',         count: 5 },
  { id: 'air',       label: 'Air',         count: 4 },
  { id: 'sea',       label: 'Sea',         count: 1 },
  { id: 'in-transit',label: 'In Transit',  count: 2 },
];

export const ENQUIRY_TABS = [
  { id: 'all',      label: 'All',      count: 5 },
  { id: 'new',      label: 'New',      count: 2 },
  { id: 'assigned', label: 'Assigned', count: 1 },
  { id: 'quoted',   label: 'Quoted',   count: 1 },
];

export const QUOTATION_TABS = [
  { id: 'all',      label: 'All',      count: 5 },
  { id: 'draft',    label: 'Draft',    count: 1 },
  { id: 'sent',     label: 'Sent',     count: 2 },
  { id: 'accepted', label: 'Accepted', count: 1 },
];
