// ── Call Entries ──────────────────────────────────────────────────────────────

export const CALL_ENTRIES = [
  { id: 1, number: 'CEMUM26050009', customer: 'Yuvaan Techno',       callDate: '01-05-2026', followUpDate: '15-05-2026', followUpAction: 'Callback', status: 'Pending With Followup', lastModified: '07-05-2026', createdBy: 'Kedar Shetgaonkar', branch: 'Mumbai' },
  { id: 2, number: 'CEMUM26050007', customer: 'Nirav Technologies',  callDate: '05-05-2026', followUpDate: '23-05-2026', followUpAction: 'Visit',    status: 'Pending With Followup', lastModified: '07-05-2026', createdBy: 'Kedar Shetgaonkar', branch: 'Mumbai' },
  { id: 3, number: 'CEMUM26050005', customer: 'Apex Logistics',      callDate: '03-05-2026', followUpDate: '18-05-2026', followUpAction: 'Meeting',  status: 'Interested',           lastModified: '06-05-2026', createdBy: 'Kedar Shetgaonkar', branch: 'Delhi'  },
  { id: 4, number: 'CEMUM26050003', customer: 'Global Exports Ltd',  callDate: '02-05-2026', followUpDate: '12-05-2026', followUpAction: 'Callback', status: 'Converted',            lastModified: '05-05-2026', createdBy: 'Priya Mehta',         branch: 'Pune'   },
  { id: 5, number: 'CEMUM26050001', customer: 'SkyFreight India',    callDate: '28-04-2026', followUpDate: '10-05-2026', followUpAction: 'WhatsApp', status: 'Not Interested',       lastModified: '04-05-2026', createdBy: 'Priya Mehta',         branch: 'Pune'   },
  { id: 6, number: 'CEMUM26040015', customer: 'Bharat Cargo Co.',    callDate: '25-04-2026', followUpDate: '08-05-2026', followUpAction: 'Email',    status: 'Interested',           lastModified: '02-05-2026', createdBy: 'Ravi Kulkarni',       branch: 'Delhi'  },
];

export const CALL_ENTRY_COLUMNS = [
  { key: 'number',         label: 'Call Entry No',    sortable: true  },
  { key: 'customer',       label: 'Customer',         sortable: true  },
  { key: 'callDate',       label: 'Call Date',        sortable: true  },
  { key: 'followUpDate',   label: 'FollowUp Date',    sortable: true  },
  { key: 'followUpAction', label: 'FollowUp Action',  sortable: false },
  { key: 'status',         label: 'Status',           sortable: true  },
  { key: 'lastModified',   label: 'Last Modified',    sortable: true  },
  { key: 'createdBy',      label: 'Created By',       sortable: true  },
  { key: 'branch',         label: 'Branch',           sortable: false },
];

// ── Pipeline ──────────────────────────────────────────────────────────────────

export const PIPELINE_ROWS = [
  { id: 1, customer: 'Yuvaan Techno',      updatedDate: '07-05-2026', status: 'No Call Entry',          contacts: [{ name: 'Yuvaan',   role: 'Manager',  email: 'yuvaan@gmail.com',   phone: '9879088908' }], address: 'Andheri, Mumbai, MH',      createdBy: 'Kedar Shetgaonkar', salesperson: 'Kedar Shetgaonkar' },
  { id: 2, customer: 'Nirav Technologies', updatedDate: '06-05-2026', status: 'Pending With Followup',  contacts: [{ name: 'Nirav',    role: 'Director', email: 'nirav@niravtech.in', phone: '9820112233' }], address: 'Powai, Mumbai, MH',        createdBy: 'Kedar Shetgaonkar', salesperson: 'Kedar Shetgaonkar' },
  { id: 3, customer: 'Apex Logistics',     updatedDate: '05-05-2026', status: 'Interested',             contacts: [{ name: 'Sneha',    role: 'Manager',  email: 'sneha@apex.com',     phone: '9811223344' }], address: 'Connaught Place, Delhi',   createdBy: 'Priya Mehta',       salesperson: 'Priya Mehta'       },
  { id: 4, customer: 'Global Exports Ltd', updatedDate: '04-05-2026', status: 'Converted',              contacts: [{ name: 'Ramesh',   role: 'CEO',      email: 'ramesh@global.co',   phone: '9876543210' }], address: 'Kothrud, Pune, MH',        createdBy: 'Priya Mehta',       salesperson: 'Priya Mehta'       },
  { id: 5, customer: 'Bharat Cargo Co.',   updatedDate: '03-05-2026', status: 'No Call Entry',          contacts: [{ name: 'Suresh',   role: 'Ops Head', email: 'suresh@bharatcargo.in',phone: '9966778899'}], address: 'Karol Bagh, Delhi, DL',    createdBy: 'Ravi Kulkarni',     salesperson: 'Ravi Kulkarni'     },
];

export const PIPELINE_COLUMNS = [
  { key: 'customer',    label: 'Customer',     sortable: true  },
  { key: 'updatedDate', label: 'Updated Date', sortable: true  },
  { key: 'status',      label: 'Status',       sortable: true  },
  { key: 'contacts',    label: 'Contacts',     sortable: false },
  { key: 'address',     label: 'Address',      sortable: true  },
  { key: 'createdBy',   label: 'Created By',   sortable: true  },
  { key: 'salesperson', label: 'Salesperson',  sortable: true  },
];

// ── Bookings ──────────────────────────────────────────────────────────────────

export const BOOKINGS = [
  { id: 1, number: 'BK26050001', customer: 'Global Exports Ltd',  origin: 'Mumbai',  destination: 'Dubai, UAE',       mode: 'Air Freight', bookingDate: '05-05-2026', etd: '12-05-2026', eta: '13-05-2026', status: 'Confirmed',  weight: '850 KG',   amount: 125000, createdBy: 'Kedar Shetgaonkar', branch: 'Mumbai' },
  { id: 2, number: 'BK26050002', customer: 'Apex Logistics',      origin: 'Delhi',   destination: 'London, UK',       mode: 'Air Freight', bookingDate: '06-05-2026', etd: '14-05-2026', eta: '15-05-2026', status: 'Pending',   weight: '1200 KG',  amount: 210000, createdBy: 'Priya Mehta',       branch: 'Delhi'  },
  { id: 3, number: 'BK26050003', customer: 'Yuvaan Techno',       origin: 'Mumbai',  destination: 'Singapore',        mode: 'Sea Freight', bookingDate: '04-05-2026', etd: '18-05-2026', eta: '28-05-2026', status: 'Confirmed', weight: '5000 KG',  amount: 85000,  createdBy: 'Kedar Shetgaonkar', branch: 'Mumbai' },
  { id: 4, number: 'BK26050004', customer: 'Nirav Technologies',  origin: 'Pune',    destination: 'Frankfurt, DE',    mode: 'Air Freight', bookingDate: '07-05-2026', etd: '15-05-2026', eta: '16-05-2026', status: 'Confirmed', weight: '320 KG',   amount: 72000,  createdBy: 'Kedar Shetgaonkar', branch: 'Mumbai' },
  { id: 5, number: 'BK26050005', customer: 'SkyFreight India',    origin: 'Chennai', destination: 'Melbourne, AU',    mode: 'Sea Freight', bookingDate: '03-05-2026', etd: '20-05-2026', eta: '10-06-2026', status: 'Cancelled', weight: '8000 KG',  amount: 155000, createdBy: 'Ravi Kulkarni',     branch: 'Delhi'  },
  { id: 6, number: 'BK26040018', customer: 'Bharat Cargo Co.',    origin: 'Delhi',   destination: 'New York, US',     mode: 'Air Freight', bookingDate: '28-04-2026', etd: '09-05-2026', eta: '10-05-2026', status: 'In Transit',weight: '680 KG',   amount: 143000, createdBy: 'Ravi Kulkarni',     branch: 'Delhi'  },
];

export const BOOKING_COLUMNS = [
  { key: 'number',      label: 'Booking No',    sortable: true  },
  { key: 'customer',    label: 'Customer',      sortable: true  },
  { key: 'origin',      label: 'Origin',        sortable: true  },
  { key: 'destination', label: 'Destination',   sortable: true  },
  { key: 'mode',        label: 'Mode',          sortable: true  },
  { key: 'etd',         label: 'ETD',           sortable: true  },
  { key: 'eta',         label: 'ETA',           sortable: true  },
  { key: 'weight',      label: 'Weight',        sortable: false },
  { key: 'amount',      label: 'Amount (₹)',    sortable: true  },
  { key: 'status',      label: 'Status',        sortable: true  },
  { key: 'createdBy',   label: 'Created By',    sortable: true  },
];

// ── Shipments ─────────────────────────────────────────────────────────────────

export const SHIPMENTS = [
  { id: 1, number: 'SH26050001', bookingNo: 'BK26050003', customer: 'Yuvaan Techno',      origin: 'JNPT, Mumbai', destination: 'Singapore Port', mode: 'Sea', awb: 'MSKU123456', etd: '18-05-2026', eta: '28-05-2026', status: 'Booked',      containers: "1×20'FCL", weight: '5000 KG', createdBy: 'Kedar Shetgaonkar' },
  { id: 2, number: 'SH26050002', bookingNo: 'BK26050001', customer: 'Global Exports Ltd', origin: 'Mumbai Airport',destination: 'Dubai Airport',   mode: 'Air', awb: 'EK-724501',  etd: '12-05-2026', eta: '13-05-2026', status: 'In Transit',  containers: '—',        weight: '850 KG',  createdBy: 'Kedar Shetgaonkar' },
  { id: 3, number: 'SH26050003', bookingNo: 'BK26050004', customer: 'Nirav Technologies', origin: 'Pune Airport',  destination: 'Frankfurt Airport',mode: 'Air', awb: 'LH-901234',  etd: '15-05-2026', eta: '16-05-2026', status: 'Booked',      containers: '—',        weight: '320 KG',  createdBy: 'Kedar Shetgaonkar' },
  { id: 4, number: 'SH26040018', bookingNo: 'BK26040018', customer: 'Bharat Cargo Co.',   origin: 'Delhi Airport', destination: 'JFK, New York',    mode: 'Air', awb: 'AI-556677',  etd: '09-05-2026', eta: '10-05-2026', status: 'Delivered',   containers: '—',        weight: '680 KG',  createdBy: 'Ravi Kulkarni'     },
  { id: 5, number: 'SH26050004', bookingNo: 'BK26050002', customer: 'Apex Logistics',     origin: 'Delhi Airport', destination: 'Heathrow, London', mode: 'Air', awb: 'BA-112233',  etd: '14-05-2026', eta: '15-05-2026', status: 'Delayed',     containers: '—',        weight: '1200 KG', createdBy: 'Priya Mehta'       },
];

export const SHIPMENT_COLUMNS = [
  { key: 'number',      label: 'Shipment No',   sortable: true  },
  { key: 'bookingNo',   label: 'Booking Ref',   sortable: true  },
  { key: 'customer',    label: 'Customer',      sortable: true  },
  { key: 'origin',      label: 'Origin',        sortable: false },
  { key: 'destination', label: 'Destination',   sortable: false },
  { key: 'mode',        label: 'Mode',          sortable: true  },
  { key: 'awb',         label: 'AWB / MBL',     sortable: false },
  { key: 'etd',         label: 'ETD',           sortable: true  },
  { key: 'eta',         label: 'ETA',           sortable: true  },
  { key: 'weight',      label: 'Weight',        sortable: false },
  { key: 'status',      label: 'Status',        sortable: true  },
];

// ── Enquiries ─────────────────────────────────────────────────────────────────

export const ENQUIRIES = [
  { id: 1, number: 'ENQ26050001', customer: 'Apex Logistics',     service: 'Air Freight', origin: 'Delhi',   destination: 'London, UK',    commodity: 'Electronics', weight: '500 KG',  date: '03-05-2026', status: 'New',      assignedTo: 'Kedar Shetgaonkar', branch: 'Delhi'  },
  { id: 2, number: 'ENQ26050002', customer: 'Yuvaan Techno',      service: 'Sea Freight', origin: 'Mumbai',  destination: 'Rotterdam, NL', commodity: 'Machinery',   weight: '12000 KG',date: '05-05-2026', status: 'Quoted',    assignedTo: 'Kedar Shetgaonkar', branch: 'Mumbai' },
  { id: 3, number: 'ENQ26050003', customer: 'Bharat Cargo Co.',   service: 'Air Freight', origin: 'Chennai', destination: 'Dubai, UAE',    commodity: 'Textile',     weight: '800 KG',  date: '06-05-2026', status: 'Assigned', assignedTo: 'Priya Mehta',       branch: 'Delhi'  },
  { id: 4, number: 'ENQ26050004', customer: 'SkyFreight India',   service: 'Sea Freight', origin: 'Pune',    destination: 'Hamburg, DE',   commodity: 'Chemicals',   weight: '20000 KG',date: '07-05-2026', status: 'New',      assignedTo: '—',                 branch: 'Mumbai' },
  { id: 5, number: 'ENQ26040022', customer: 'Nirav Technologies', service: 'Air Freight', origin: 'Mumbai',  destination: 'Singapore',     commodity: 'Electronics', weight: '250 KG',  date: '28-04-2026', status: 'Closed',   assignedTo: 'Ravi Kulkarni',     branch: 'Mumbai' },
];

export const ENQUIRY_COLUMNS = [
  { key: 'number',      label: 'Enquiry No',    sortable: true  },
  { key: 'customer',    label: 'Customer',      sortable: true  },
  { key: 'service',     label: 'Service',       sortable: true  },
  { key: 'origin',      label: 'Origin',        sortable: false },
  { key: 'destination', label: 'Destination',   sortable: false },
  { key: 'commodity',   label: 'Commodity',     sortable: false },
  { key: 'weight',      label: 'Weight',        sortable: false },
  { key: 'date',        label: 'Date',          sortable: true  },
  { key: 'status',      label: 'Status',        sortable: true  },
  { key: 'assignedTo',  label: 'Assigned To',   sortable: true  },
];

// ── Quotations ────────────────────────────────────────────────────────────────

export const QUOTATIONS = [
  { id: 1, number: 'QT26050001', enquiryNo: 'ENQ26050002', customer: 'Yuvaan Techno',      service: 'Sea Freight', origin: 'Mumbai',  destination: 'Rotterdam, NL', amount: 85000,  currency: 'INR', validTill: '25-05-2026', date: '06-05-2026', status: 'Sent',     createdBy: 'Kedar Shetgaonkar' },
  { id: 2, number: 'QT26050002', enquiryNo: 'ENQ26050001', customer: 'Apex Logistics',     service: 'Air Freight', origin: 'Delhi',   destination: 'London, UK',    amount: 195000, currency: 'INR', validTill: '22-05-2026', date: '07-05-2026', status: 'Draft',    createdBy: 'Kedar Shetgaonkar' },
  { id: 3, number: 'QT26050003', enquiryNo: 'ENQ26050003', customer: 'Bharat Cargo Co.',   service: 'Air Freight', origin: 'Chennai', destination: 'Dubai, UAE',    amount: 68000,  currency: 'INR', validTill: '20-05-2026', date: '07-05-2026', status: 'Sent',     createdBy: 'Priya Mehta'       },
  { id: 4, number: 'QT26040018', enquiryNo: 'ENQ26040022', customer: 'Nirav Technologies', service: 'Air Freight', origin: 'Mumbai',  destination: 'Singapore',     amount: 42000,  currency: 'INR', validTill: '15-05-2026', date: '29-04-2026', status: 'Accepted', createdBy: 'Ravi Kulkarni'     },
  { id: 5, number: 'QT26040015', enquiryNo: '—',           customer: 'SkyFreight India',   service: 'Sea Freight', origin: 'Pune',    destination: 'Hamburg, DE',   amount: 310000, currency: 'INR', validTill: '10-05-2026', date: '25-04-2026', status: 'Rejected', createdBy: 'Priya Mehta'       },
];

export const QUOTATION_COLUMNS = [
  { key: 'number',      label: 'Quotation No',  sortable: true  },
  { key: 'enquiryNo',   label: 'Enquiry Ref',   sortable: false },
  { key: 'customer',    label: 'Customer',      sortable: true  },
  { key: 'service',     label: 'Service',       sortable: true  },
  { key: 'origin',      label: 'Origin',        sortable: false },
  { key: 'destination', label: 'Destination',   sortable: false },
  { key: 'amount',      label: 'Amount (₹)',    sortable: true  },
  { key: 'validTill',   label: 'Valid Till',    sortable: true  },
  { key: 'date',        label: 'Date',          sortable: true  },
  { key: 'status',      label: 'Status',        sortable: true  },
  { key: 'createdBy',   label: 'Created By',    sortable: false },
];

// ── Call History ──────────────────────────────────────────────────────────────

export const CALL_HISTORY = [
  {
    date: '01 May 2026', time: '8:30 AM – 10:31 AM',
    contacts: [{ name: 'Yuvaan', role: 'Manager', email: 'yuvaan@gmail.com', phone: '9879088908' }],
    mode: 'Visit', callStatus: 'Interested', followupAction: 'Callback',
    followupDate: '15 May 2026', summary: 'Discussed FCL requirements for Singapore route.',
  },
  {
    date: '15 Apr 2026', time: '11:00 AM – 11:45 AM',
    contacts: [{ name: 'Yuvaan', role: 'Manager', email: 'yuvaan@gmail.com', phone: '9879088908' }],
    mode: 'Phone Call', callStatus: 'Pending With Followup', followupAction: 'Visit',
    followupDate: '01 May 2026', summary: 'Initial inquiry about sea freight to Singapore.',
  },
];
