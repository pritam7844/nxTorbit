import React from 'react';
import { Layout, Menu, Badge, Typography } from 'antd';
import { 
  LayoutDashboard, 
  FolderOpen, 
  Activity, 
  List, 
  PlusCircle, 
  PhoneCall, 
  HelpCircle, 
  FileText, 
  Calendar, 
  Truck, 
  BarChart3,
  ChevronRight
} from 'lucide-react';
import { NAV_ITEMS } from '../constants/navigation';

const { Sider } = Layout;
const { Text } = Typography;

const ICON_MAP = {
  dashboard: <LayoutDashboard size={18} />,
  folder:    <FolderOpen size={18} />,
  pipeline:  <Activity size={18} />,
  list:      <List size={16} />,
  plus:      <PlusCircle size={16} />,
  phone:     <PhoneCall size={18} />,
  help:      <HelpCircle size={18} />,
  document:  <FileText size={18} />,
  calendar:  <Calendar size={18} />,
  truck:     <Truck size={18} />,
  chart:     <BarChart3 size={18} />,
};

const mapNavItems = (items, onNavigate) => {
  return items.map(item => {
    const hasChildren = item.children && item.children.length > 0;
    
    return {
      key: item.id,
      label: (
        <div className="flex items-center justify-between w-full group">
          <span className="text-[13px] font-medium tracking-tight">{item.label}</span>
          {item.badge && (
            <Badge 
              count={item.badge} 
              size="small" 
              style={{ 
                backgroundColor: '#e6f4f4', 
                color: '#0d6b6b', 
                fontSize: '10px',
                fontWeight: 'bold',
                boxShadow: 'none',
                border: '1px solid rgba(13, 107, 107, 0.1)'
              }} 
            />
          )}
        </div>
      ),
      icon: <span className="icon-wrapper transition-all group-hover:scale-110">{ICON_MAP[item.icon] || <FolderOpen size={18} />}</span>,
      children: hasChildren ? mapNavItems(item.children, onNavigate) : null,
      onClick: hasChildren ? null : () => item.page && onNavigate(item.page),
      className: 'modern-menu-item'
    };
  });
};

export default function Sidebar({ currentPage, onNavigate, collapsed }) {
  const menuItems = mapNavItems(NAV_ITEMS, onNavigate);

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      trigger={null}
      width={260}
      collapsedWidth={80}
      theme="light"
      style={{
        overflow: 'auto',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 1000,
        backgroundColor: '#ffffff'
      }}
      className="border-r border-gray-100/50 shadow-[4px_0_24px_rgba(0,0,0,0.02)]"
    >
      <div className="flex items-center gap-2.5 px-6 h-[72px] flex-shrink-0 border-b border-gray-50 mb-4 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0d6b6b] to-[#042e2e] flex items-center justify-center shadow-lg shadow-teal-900/20">
            <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
              <path d="M12 28L20 12L28 28" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15 22H25" stroke="white" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="28" cy="14" r="4" fill="#4ade80"/>
            </svg>
          </div>
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-[#1a1c1e] font-black text-lg leading-tight tracking-tighter">
              NX<span className="text-[#0d6b6b]">T</span>orbit
            </p>
          </div>
        )}
      </div>

      <div className="px-3">
        <Menu
          mode="inline"
          selectedKeys={[currentPage]}
          defaultOpenKeys={['organizer', 'call-entry', 'pipeline']}
          items={menuItems}
          inlineIndent={16}
          expandIcon={({ isOpen }) => (
            <ChevronRight 
              size={14} 
              className={`transition-transform duration-300 text-gray-400 ${isOpen ? 'rotate-90 text-[#0d6b6b]' : ''}`} 
            />
          )}
          className="border-none modern-tree-menu"
        />
      </div>

      {!collapsed && (
        <div className="mt-auto p-6">
          <div className="p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
            <Text className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Support</Text>
            <div className="flex items-center gap-3">
              <HelpCircle size={16} className="text-[#0d6b6b]" />
              <Text className="text-xs font-semibold text-gray-600 hover:text-[#0d6b6b] cursor-pointer">Help Center</Text>
            </div>
          </div>
        </div>
      )}
    </Sider>
  );
}
