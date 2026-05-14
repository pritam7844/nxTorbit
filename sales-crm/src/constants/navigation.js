export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Sales Dashboard',
    icon: 'dashboard',
    page: 'dashboard',
  },
  {
    id: 'organizer',
    label: 'Sales Organizer',
    icon: 'folder',
    children: [
      {
        id: 'pipeline',
        label: 'Pipe Line',
        icon: 'pipeline',
        children: [
          { id: 'pipeline-data',   label: 'Pipeline Data',    icon: 'list', page: 'pipeline',         badge: 2 },
          { id: 'create-pipeline', label: 'Create Pipeline',  icon: 'plus', page: 'create-pipeline' },
        ],
      },
      {
        id: 'call-entry',
        label: 'Call Entry',
        icon: 'phone',
        children: [
          { id: 'call-list',   label: 'Call Entry List',   icon: 'list', page: 'call-list',   badge: 4 },
          { id: 'create-call', label: 'Create Call Entry', icon: 'plus', page: 'create-call' },
        ],
      },
      { id: 'enquiry',   label: 'Enquiry',   icon: 'help',     page: 'enquiry' },
      { id: 'quotation', label: 'Quotation', icon: 'document', page: 'quotation' },
    ],
  },
  { id: 'booking',  label: 'Booking',  icon: 'calendar', page: 'booking' },
  { id: 'shipment', label: 'Shipment', icon: 'truck',    page: 'shipment' },
  { id: 'report',   label: 'Report',   icon: 'chart',    page: 'report' },
];

export const SECTION_GROUPS = [
  { id: 'main',       label: 'Overview',   itemIds: ['dashboard'] },
  { id: 'sales',      label: 'Sales',      itemIds: ['organizer'] },
  { id: 'operations', label: 'Operations', itemIds: ['booking', 'shipment'] },
  { id: 'analytics',  label: 'Analytics',  itemIds: ['report'] },
];

export const DEFAULT_OPEN_ITEMS    = ['organizer', 'call-entry', 'pipeline'];
export const DEFAULT_OPEN_SECTIONS = ['main', 'sales', 'operations', 'analytics'];
