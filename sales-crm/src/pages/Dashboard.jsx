import React from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Progress,
  Table,
  Tag,
  Button,
  Typography,
  Space,
  Avatar,
  List,
  ConfigProvider,
  Divider,
  Badge as AntBadge
} from 'antd';
import {
  PlusOutlined,
  ArrowUpOutlined,
  UserOutlined,
  PhoneOutlined,
  FileTextOutlined,
  ThunderboltOutlined,
  MoreOutlined
} from '@ant-design/icons';
import {
  Activity,
  Globe,
  Layout,
  Zap
} from 'lucide-react';
import { CALL_ENTRIES } from '../constants/tableData';

const { Title, Text } = Typography;

const STATS = [
  { label: 'Total Calls', value: 6, sub: '+2 this week', color: '#0d6b6b', icon: <PhoneOutlined size={14} /> },
  { label: 'Pending Followup', value: 2, sub: 'Due this week', color: '#faad14', icon: <Activity size={14} /> },
  { label: 'Interested', value: 2, sub: '+1 this month', color: '#52c41a', icon: <Zap size={14} /> },
  { label: 'Converted', value: 1, sub: '+25% vs last mo', color: '#0d6b6b', icon: <Layout size={14} /> },
  { label: 'Active Bookings', value: 5, sub: '3 air · 2 sea', color: '#1890ff', icon: <Globe size={14} /> },
  { label: 'Pipeline Revenue', value: 635000, sub: 'Active pipeline', color: '#0d6b6b', prefix: '₹', suffix: 'L', isCurrency: true, icon: <ThunderboltOutlined size={14} /> },
];

const ACTIVITIES = [
  { time: '2h ago', text: 'Call entry created for Yuvaan Techno', user: 'KS', color: '#0d6b6b' },
  { time: '4h ago', text: 'Global Exports Ltd status → Converted', user: 'KS', color: '#52c41a' },
  { time: '6h ago', text: 'Booking BK26050001 confirmed for Dubai', user: 'KS', color: '#1890ff' },
  { time: '1d ago', text: 'Quotation QT26050001 sent to Yuvaan Techno', user: 'KS', color: '#0d6b6b' },
  { time: '1d ago', text: 'Follow-up scheduled for Nirav Technologies', user: 'PM', color: '#722ed1' },
];

const TOP_CUSTOMERS = [
  { name: 'Global Exports Ltd', calls: 4, value: '₹1,25,000', trend: '+12%' },
  { name: 'Yuvaan Techno', calls: 3, value: '₹85,000', trend: '+5%' },
  { name: 'Apex Logistics', calls: 2, value: '₹1,95,000', trend: '+18%' },
  { name: 'Nirav Technologies', calls: 2, value: '₹72,000', trend: '+2%' },
];

export default function Dashboard({ onNavigate }) {
  const columns = [
    {
      title: 'Entry ID',
      dataIndex: 'number',
      key: 'number',
      render: (text) => <Text strong className="text-[#0d6b6b] hover:underline cursor-pointer">{text}</Text>,
    },
    {
      title: 'Customer',
      dataIndex: 'customer',
      key: 'customer',
      render: (text) => <Text strong className="text-gray-700">{text}</Text>,
    },
    {
      title: 'Call Date',
      dataIndex: 'callDate',
      key: 'callDate',
      responsive: ['md'],
      render: (date) => <Text className="text-gray-400 text-xs font-medium">{date}</Text>
    },
    {
      title: 'Action',
      dataIndex: 'followUpAction',
      key: 'followUpAction',
      render: (action) => <Text className="text-gray-500 text-xs italic">{action}</Text>
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        let bg = 'bg-gray-100';
        let text = 'text-gray-600';

        if (status === 'Interested') { bg = 'bg-green-50'; text = 'text-green-600'; }
        if (status.includes('Pending')) { bg = 'bg-amber-50'; text = 'text-amber-600'; }
        if (status === 'Converted') { bg = 'bg-teal-50'; text = 'text-teal-600'; }

        return (
          <div className={`inline-flex items-center px-3 py-1 rounded-full ${bg} ${text} text-[10px] font-bold uppercase tracking-wider`}>
            <div className={`w-1.5 h-1.5 rounded-full mr-2 ${text.replace('text', 'bg')}`} />
            {status}
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-10">
      {/* Elite Header Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-[#042e2e] p-8 md:p-10 shadow-[0_20px_50px_-12px_rgba(4,46,46,0.3)] border border-white/5">
        {/* Animated Background Layers */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[120px] -mr-40 -mt-40" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#0d6b6b]/20 rounded-full blur-[100px] -ml-20 -mb-20" />

        {/* Abstract SVG Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 L100 0" stroke="white" strokeWidth="0.1" />
            <path d="M0 80 L80 0" stroke="white" strokeWidth="0.1" />
            <path d="M0 60 L60 0" stroke="white" strokeWidth="0.1" />
            <path d="M20 100 L100 20" stroke="white" strokeWidth="0.1" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-end justify-between gap-10">
          <div className="space-y-6 max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <Text className="text-[10px] font-black uppercase tracking-[0.2em] !text-white/90">Live Intelligence</Text>
              </div>
              <div className="px-4 py-1.5 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-300 text-[10px] font-black uppercase tracking-widest">
                v2.4.0 Active
              </div>
            </div>

            <div className="space-y-2">
              <Title level={1} className="!text-white m-0 !text-3xl md:!text-4xl font-black tracking-tighter leading-tight">
                Sales <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-400">Dashboard</span>
              </Title>
              <Text className="!text-white/70 text-lg md:text-xl font-medium block">
                Monitor performance, track pipelines, and manage customer relations.
              </Text>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-3">
                <Avatar size={48} className="border-2 border-teal-500/30 shadow-xl" src="https://ui-avatars.com/api/?name=Kedar+S&background=0d6b6b&color=fff" />
                <div>
                  <Text className="!text-white font-bold block text-base">Kedar Shetgaonkar</Text>
                  <Text className="!text-white/60 text-xs font-bold uppercase tracking-widest">Lead Sales Manager</Text>
                </div>
              </div>
              <Divider type="vertical" className="border-white/10 h-10 hidden md:block" />
              <div className="space-y-1">
                <Text className="!text-white/60 text-[10px] font-black uppercase tracking-widest block">Session Active</Text>
                <Space size="small" className="!text-white">
                  <Globe size={14} className="text-teal-400" />
                  <Text className="!text-white font-bold">14 May 2026, 23:12</Text>
                </Space>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 xl:mb-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              onClick={() => onNavigate('create-call')}
              className="h-16 px-10 rounded-[20px] bg-white text-[#042e2e] border-none font-black text-sm uppercase tracking-widest hover:!bg-teal-50 hover:!text-[#0d6b6b] shadow-[0_20px_40px_-10px_rgba(255,255,255,0.2)] transition-all hover:-translate-y-1 active:scale-95"
            >
              New Call Entry
            </Button>
            <Button
              ghost
              icon={<Zap size={18} />}
              size="large"
              onClick={() => onNavigate('create-pipeline')}
              className="h-16 px-10 rounded-[20px] text-white border-white/20 backdrop-blur-xl hover:!bg-white/5 hover:!border-white/40 transition-all font-black text-sm uppercase tracking-widest"
            >
              Quick Pipeline
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Stats - Premium Cards */}
      <Row gutter={[24, 24]}>
        {STATS.map(s => (
          <Col xs={12} sm={8} lg={4} key={s.label}>
            <Card bordered={false} className="rounded-[28px] shadow-sm hover:shadow-2xl transition-all duration-500 group relative overflow-hidden bg-white border border-gray-100">
              <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-[#0d6b6b] transition-all" />
              <div className="flex items-start justify-between mb-4">
                <div className={`p-2.5 rounded-xl bg-gray-50 text-gray-400 group-hover:text-[#0d6b6b] group-hover:bg-[#0d6b6b]/5 transition-all`}>
                  {s.icon}
                </div>
                {s.sub.startsWith('+') && (
                  <Tag color="success" className="m-0 border-none rounded-full px-2 text-[10px] font-bold">
                    <ArrowUpOutlined /> {s.sub.split(' ')[0]}
                  </Tag>
                )}
              </div>
              <Statistic
                title={<Text className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 block mb-1">{s.label}</Text>}
                value={s.isCurrency ? s.value / 100000 : s.value}
                precision={s.isCurrency ? 2 : 0}
                prefix={s.prefix}
                suffix={s.suffix}
                valueStyle={{ color: '#0d6b6b', fontWeight: 900, fontSize: '32px', letterSpacing: '-1.5px', lineHeight: 1 }}
              />
              <div className="mt-4">
                <Text className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{s.sub.includes(' ') ? s.sub.split(' ').slice(1).join(' ') : s.sub}</Text>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[32, 32]}>
        <Col xs={24} lg={17}>
          <div className="space-y-10">
            {/* Main Table Card */}
            <Card
              title={
                <div className="py-2">
                  <Title level={4} className="m-0 font-black tracking-tight text-gray-800">Recent Transactions</Title>
                  <Text className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Latest 5 call entries processed</Text>
                </div>
              }
              extra={
                <Button onClick={() => onNavigate('call-list')} className="rounded-full font-black text-[10px] uppercase tracking-widest border-gray-200 hover:text-[#0d6b6b] hover:border-[#0d6b6b]">
                  Full History
                </Button>
              }
              bordered={false}
              className="rounded-[32px] shadow-sm border border-gray-50"
              bodyStyle={{ padding: '0 24px 24px' }}
            >
              <Table
                columns={columns}
                dataSource={CALL_ENTRIES.slice(0, 5)}
                pagination={false}
                rowKey="id"
                className="modern-dashboard-table"
              />
            </Card>

            {/* Activity Card */}
            <Card
              title={<Title level={4} className="m-0 font-black tracking-tight text-gray-800">Operational Pulse</Title>}
              bordered={false}
              className="rounded-[32px] shadow-sm border border-gray-50"
            >
              <List
                itemLayout="horizontal"
                dataSource={ACTIVITIES}
                renderItem={(item) => (
                  <List.Item className="border-gray-50 py-5">
                    <List.Item.Meta
                      avatar={<Avatar size={54} className="rounded-2xl" style={{ backgroundColor: `${item.color}10`, color: item.color }} icon={<UserOutlined />} />}
                      title={<Text className="text-base font-bold text-gray-800">{item.text}</Text>}
                      description={
                        <Space className="mt-1">
                          <Text className="text-[10px] font-black uppercase tracking-widest text-[#0d6b6b] bg-[#0d6b6b]/5 px-2 py-0.5 rounded">{item.user}</Text>
                          <Divider type="vertical" className="border-gray-200" />
                          <Text className="text-[11px] font-medium text-gray-400">{item.time}</Text>
                        </Space>
                      }
                    />
                    <Button type="text" icon={<MoreOutlined className="text-gray-300" />} />
                  </List.Item>
                )}
              />
            </Card>
          </div>
        </Col>

        <Col xs={24} lg={7}>
          <div className="space-y-10">
            {/* Conversion Card */}
            <Card bordered={false} className="rounded-[32px] shadow-sm bg-[#0d6b6b] p-2 overflow-hidden relative group">
              <div className="absolute top-[-20%] right-[-20%] w-40 h-40 bg-white/5 rounded-full blur-2xl group-hover:scale-125 transition-all duration-700" />
              <div className="relative z-10 text-center py-8">
                <AntBadge count={<Zap className="text-yellow-400 fill-yellow-400" size={24} />} offset={[-10, 10]}>
                  <Progress
                    type="circle"
                    percent={75}
                    strokeColor="#4ade80"
                    strokeWidth={8}
                    size={140}
                    format={() => ''}
                  />
                </AntBadge>
                <div className="mt-6">
                  <Title level={1} className="m-0 text-white font-black !text-5xl">16.7%</Title>
                  <Text className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em]">Efficiency Rating</Text>
                </div>
              </div>
            </Card>

            {/* Performance Ranking */}
            <Card
              title={<Text className="font-black tracking-tight text-gray-800 text-base">Top Performing Leads</Text>}
              bordered={false}
              className="rounded-[32px] shadow-sm"
              bodyStyle={{ padding: '0 24px' }}
            >
              <List
                dataSource={TOP_CUSTOMERS}
                renderItem={(item, i) => (
                  <List.Item className="border-gray-50 py-4">
                    <div className="flex items-center gap-4 w-full">
                      <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-sm font-black text-gray-400 group-hover:bg-[#0d6b6b] group-hover:text-white transition-all">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <Text strong className="text-sm block text-gray-800">{item.name}</Text>
                        <Text className="text-[10px] font-bold text-gray-400 uppercase">{item.calls} Interactions</Text>
                      </div>
                      <div className="text-right">
                        <Text strong className="text-[#0d6b6b] text-sm block">{item.value}</Text>
                        <Text className="text-[10px] font-bold text-green-500">{item.trend}</Text>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            </Card>

            {/* Command Center */}
            <Card
              title={<Text className="font-black tracking-tight text-gray-800 text-base">Command Center</Text>}
              bordered={false}
              className="rounded-[32px] shadow-sm bg-gray-50/50"
            >
              <Row gutter={[12, 12]}>
                {[
                  { label: 'Pipeline', icon: <ThunderboltOutlined size={20} />, color: '#0d6b6b' },
                  { label: 'Support', icon: <PhoneOutlined size={20} />, color: '#1890ff' },
                  { label: 'Reports', icon: <FileTextOutlined size={20} />, color: '#722ed1' },
                  { label: 'Settings', icon: <MoreOutlined size={20} />, color: '#faad14' },
                ].map(action => (
                  <Col span={12} key={action.label}>
                    <Button block className="h-24 flex flex-col items-center justify-center gap-2 rounded-[24px] border-none bg-white shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group">
                      <span className="text-gray-400 group-hover:text-[#0d6b6b] transition-colors">{action.icon}</span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-gray-600">{action.label}</span>
                    </Button>
                  </Col>
                ))}
              </Row>
            </Card>
          </div>
        </Col>
      </Row>
    </div>
  );
}
