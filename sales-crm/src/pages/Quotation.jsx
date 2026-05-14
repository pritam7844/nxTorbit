import { useState } from 'react';
import {
  Table,
  Card,
  Row,
  Col,
  Statistic,
  Button,
  Tabs,
  Input,
  Tag,
  Space,
  Typography,
  Tooltip
} from 'antd';
import {
  PlusOutlined,
  FilterOutlined,
  SearchOutlined,
  MoreOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons';
import { QUOTATIONS } from '../constants/tableData';
import { QUOTATION_STATUS_MAP, QUOTATION_TABS } from '../constants/options';

const { Title, Text } = Typography;

const STATS = [
  { label: 'Total Quotations', value: 5, sub: 'All time', color: '#0d6b6b' },
  { label: 'Sent', value: 2, sub: 'Awaiting reply', color: '#1890ff' },
  { label: 'Accepted', value: 1, sub: 'Won deals', color: '#52c41a' },
  { label: 'Total Value', value: 700000, sub: 'Sent quotations', prefix: '₹', suffix: 'L', isCurrency: true },
];

export default function Quotation() {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const filtered = QUOTATIONS.filter(q =>
    q.number.toLowerCase().includes(search.toLowerCase()) ||
    q.customer.toLowerCase().includes(search.toLowerCase())
  );

  const totalValue = filtered.reduce((sum, q) => sum + q.amount, 0);

  const columns = [
    {
      title: 'Quotation No',
      dataIndex: 'number',
      key: 'number',
      render: (text) => <Text strong className="text-[#0d6b6b] hover:underline cursor-pointer">{text}</Text>,
      sorter: (a, b) => a.number.localeCompare(b.number),
    },
    {
      title: 'Enquiry Ref',
      dataIndex: 'enquiryNo',
      key: 'enquiryNo',
      responsive: ['md'],
    },
    {
      title: 'Customer',
      dataIndex: 'customer',
      key: 'customer',
      sorter: (a, b) => a.customer.localeCompare(b.customer),
    },
    {
      title: 'Service',
      dataIndex: 'service',
      key: 'service',
      render: (text) => <Tag color="blue" className="font-semibold">{text}</Tag>,
    },
    {
      title: 'Route',
      key: 'route',
      render: (_, record) => (
        <Text type="secondary" className="text-xs">
          {record.origin} → {record.destination}
        </Text>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (val) => <Text strong>₹{val.toLocaleString('en-IN')}</Text>,
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const config = QUOTATION_STATUS_MAP[status] || { color: 'default' };
        // Map status to Ant Design tag colors
        const colorMap = {
          'Sent': 'processing',
          'Draft': 'default',
          'Accepted': 'success',
          'Rejected': 'error'
        };
        return <Tag color={colorMap[status] || 'default'} className="rounded-full px-3">{status}</Tag>;
      }
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space>
          <Tooltip title="View"><Button type="text" icon={<EyeOutlined />} size="small" /></Tooltip>
          <Tooltip title="Edit"><Button type="text" icon={<EditOutlined />} size="small" /></Tooltip>
          <DropdownMenu />
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header Area */}
      <div className="bg-gradient-to-r from-[#0d6b6b] to-[#042e2e] px-8 py-6 rounded-2xl shadow-lg flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-white font-black text-2xl tracking-tight m-0">Quotations</h1>
          <Text className="!text-white/60 text-sm">Create and manage freight quotations for customers</Text>
        </div>
        <Space>
          <Button type="primary" size="large" icon={<PlusOutlined />} className="font-bold shadow-md bg-white !text-[#0d6b6b] border-white hover:!bg-teal-50">
            New Quotation
          </Button>
          <Button icon={<FilterOutlined />} className="bg-white/10 text-white border-white/20 hover:bg-white/20">Filters</Button>
        </Space>
      </div>

      {/* Stats Section */}
      <Row gutter={[16, 16]}>
        {STATS.map(s => (
          <Col xs={12} lg={6} key={s.label}>
            <Card bordered={false} className="shadow-sm hover:shadow-md transition-shadow">
              <Statistic
                title={<Text type="secondary" className="text-xs uppercase font-bold tracking-wider">{s.label}</Text>}
                value={s.isCurrency ? s.value / 100000 : s.value}
                precision={s.isCurrency ? 1 : 0}
                prefix={s.prefix}
                suffix={s.suffix}
                valueStyle={{ color: s.color || '#1a1c1e', fontWeight: 800 }}
              />
              <div className="mt-1">
                <Text type="secondary" className="text-[10px]">{s.sub}</Text>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Main Table Card */}
      <Card bordered={false} className="shadow-sm overflow-hidden" bodyStyle={{ padding: 0 }}>
        <div className="px-6 pt-2 flex items-center justify-between flex-wrap border-b border-gray-100">
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            className="flex-1"
            items={QUOTATION_TABS.map(tab => ({
              key: tab.id,
              label: (
                <span>
                  {tab.label} <Text type="secondary" className="text-[10px] ml-1 bg-gray-100 px-1.5 py-0.5 rounded-full">{tab.count}</Text>
                </span>
              ),
            }))}
          />
          <div className="py-3">
            <Input
              placeholder="Search quotes..."
              prefix={<SearchOutlined className="text-gray-400" />}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-48 md:w-64 rounded-lg"
            />
          </div>
        </div>

        <div className="p-4 bg-gray-50/50 flex items-center justify-between border-b border-gray-100">
          <Text type="secondary" className="text-xs">
            Showing <Text strong>{filtered.length}</Text> of <Text strong>{QUOTATIONS.length}</Text> results
          </Text>
          <Text className="text-xs">
            Filtered value: <Text strong className="text-[#0d6b6b]">₹{totalValue.toLocaleString('en-IN')}</Text>
          </Text>
        </div>

        <Table
          columns={columns}
          dataSource={filtered}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            className: 'px-6 py-4',
          }}
          loading={loading}
          scroll={{ x: 1000 }}
          rowSelection={{
            type: 'checkbox',
          }}
          className="modern-table"
        />
      </Card>
    </div>
  );
}

function DropdownMenu() {
  return (
    <Button type="text" icon={<MoreOutlined />} size="small" />
  );
}
