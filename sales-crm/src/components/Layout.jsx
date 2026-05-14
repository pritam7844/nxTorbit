import React, { useState } from 'react';
import { Layout as AntLayout, Breadcrumb, Space, Typography } from 'antd';
import { ChevronRight } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';

const { Content, Footer } = AntLayout;
const { Text } = Typography;

export default function Layout({ children, currentPage, onNavigate, breadcrumb }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <AntLayout className="min-h-screen bg-[#f8fafc]">
      <Sidebar
        collapsed={collapsed}
        currentPage={currentPage}
        onNavigate={onNavigate}
      />

      <AntLayout
        className="flex flex-col transition-all duration-300"
        style={{ marginLeft: collapsed ? 80 : 260 }}
      >
        <Header
          onToggleSidebar={() => setCollapsed(!collapsed)}
          collapsed={collapsed}
        />

        {/* Modernized Breadcrumb Header - Chip Format */}
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="px-8 py-3 bg-white border-b border-gray-100 flex items-center justify-between sticky top-[64px] z-[99]">
            <div className="flex items-center gap-2">
              {breadcrumb.map((crumb, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <ChevronRight size={14} className="text-gray-300 mx-0.5" />}
                  <button
                    onClick={() => i === 0 && onNavigate('dashboard')}
                    className={`
                      px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all
                      ${i === 0 
                        ? 'bg-teal-50 text-[#0d6b6b] hover:bg-teal-100 cursor-pointer border border-teal-100/50' 
                        : 'bg-gray-50 text-gray-400 border border-gray-100 hover:bg-gray-100 cursor-default'
                      }
                      ${i === breadcrumb.length - 1 ? 'shadow-sm ring-1 ring-black/5 bg-white !text-gray-600' : ''}
                    `}
                  >
                    {crumb}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full border border-green-100">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <Text className="text-[9px] font-black text-green-600 uppercase tracking-[0.2em]">System Online</Text>
            </div>
          </div>
        )}

        <Content className="p-6 md:p-10 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </Content>

        <Footer className="bg-white border-t border-gray-100 py-8 px-10">
          <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <Text className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              © 2026 NXT ORBIT IT SOLUTIONS PVT. LTD.
            </Text>
            <Space size="middle" className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <a className="hover:text-[#0d6b6b]">Privacy Policy</a>
              <span>·</span>
              <a className="hover:text-[#0d6b6b]">Terms of Service</a>
              <span>·</span>
              <a className="hover:text-[#0d6b6b]">Support</a>
            </Space>
          </div>
        </Footer>
      </AntLayout>
    </AntLayout>
  );
}
