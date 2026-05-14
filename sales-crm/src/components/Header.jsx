import React, { useState } from 'react';
import { Layout, Select, Input, Badge, Avatar, Dropdown, Button, Space } from 'antd';
import { 
  MenuUnfoldOutlined, 
  MenuFoldOutlined, 
  SearchOutlined, 
  BellOutlined, 
  SyncOutlined, 
  UserOutlined, 
  LogoutOutlined, 
  SettingOutlined,
  DownOutlined
} from '@ant-design/icons';
import { CATEGORY_OPTIONS } from '../constants/options';

const { Header: AntHeader } = Layout;

const USER = {
  name:   'Kedar Shetgaonkar',
  role:   'Senior Manager - Sales',
  initials: 'KS',
  avatar: 'https://ui-avatars.com/api/?name=KS&background=0d6b6b&color=fff&size=32&bold=true',
};

const userMenuItems = [
  { key: 'profile', label: 'My Profile', icon: <UserOutlined /> },
  { key: 'settings', label: 'Settings', icon: <SettingOutlined /> },
  { type: 'divider' },
  { key: 'logout', label: 'Logout', icon: <LogoutOutlined />, danger: true },
];

export default function Header({ onToggleSidebar, collapsed }) {
  const [category, setCategory] = useState('');

  return (
    <AntHeader 
      className="bg-white px-4 flex items-center justify-between border-b border-gray-100 h-16 sticky top-0 z-[100] w-full"
      style={{ padding: '0 20px', lineHeight: '64px' }}
    >
      <div className="flex items-center gap-4 flex-1">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggleSidebar}
          className="text-gray-500 hover:text-primary-600 transition-colors"
          style={{ fontSize: '16px', width: 40, height: 40 }}
        />

        <div className="hidden sm:block">
          <Select
            placeholder="Select Category"
            style={{ width: 180 }}
            onChange={value => setCategory(value)}
            className="modern-select"
            options={CATEGORY_OPTIONS.map(o => ({ label: o, value: o }))}
            allowClear
          />
        </div>

        <div className="hidden md:block flex-1 max-w-xs">
          <Input
            placeholder="Search everything..."
            prefix={<SearchOutlined className="text-gray-400" />}
            className="rounded-lg bg-gray-50 border-none hover:bg-gray-100 focus:bg-white transition-all"
            style={{ padding: '6px 12px' }}
          />
        </div>
      </div>

      <Space size="middle" className="flex-shrink-0">
        <Button 
          icon={<SyncOutlined />} 
          className="hidden sm:flex items-center font-semibold"
        >
          PUNE
        </Button>

        <Badge dot offset={[-2, 2]}>
          <Button 
            type="text" 
            icon={<BellOutlined className="text-xl text-gray-500" />} 
            style={{ width: 40, height: 40 }}
          />
        </Badge>

        <div className="w-px h-6 bg-gray-200" />

        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
          <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-lg transition-colors">
            <div className="text-right hidden sm:block leading-tight">
              <p className="text-sm font-bold text-gray-800 m-0">{USER.name}</p>
              <p className="text-[11px] text-gray-500 m-0">{USER.role}</p>
            </div>
            <Avatar 
              src={USER.avatar} 
              icon={<UserOutlined />} 
              size="large"
              className="border border-gray-100 shadow-sm"
            />
            <DownOutlined className="text-[10px] text-gray-400" />
          </div>
        </Dropdown>
      </Space>
    </AntHeader>
  );
}
