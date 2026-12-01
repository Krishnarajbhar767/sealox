import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Group, Text, Box } from '@mantine/core';
import {
  IconHome,
  IconPackage,
  IconPhoneCall,
  IconMessageReport,
} from '@tabler/icons-react';

export const MobileBottomBar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    {
      label: 'Home',
      icon: IconHome,
      to: '/',
      isActive: location.pathname === '/',
    },
    {
      label: 'Catalog',
      icon: IconPackage,
      to: '/products',
      isActive: location.pathname.startsWith('/products'),
    },
    {
      label: 'Call Direct',
      icon: IconPhoneCall,
      href: 'tel:+919664988493',
      isActive: false,
      isExternal: true,
    },
    {
      label: 'Get Quote',
      icon: IconMessageReport,
      to: '/contact',
      isActive: location.pathname === '/contact',
    },
  ];

  return (
    <Box
      component="nav"
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.05)] select-none"
      style={{
        paddingBottom: 'max(8px, env(safe-area-inset-bottom))',
        paddingTop: '6px',
      }}
    >
      <Group justify="space-around" align="center" gap={0} wrap="nowrap" className="max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const activeClasses = item.isActive
            ? 'text-emerald-700 font-semibold'
            : 'text-slate-500 hover:text-slate-800 font-medium';

          const content = (
            <div className="flex flex-col items-center justify-center py-1 px-2 min-w-[64px] min-h-[44px] rounded-lg active:scale-95 transition-all">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full mb-0.5 transition-colors ${
                  item.isActive ? 'bg-emerald-50 text-emerald-600' : 'text-slate-500'
                }`}
              >
                <Icon size={19} stroke={item.isActive ? 2.2 : 1.7} />
              </div>
              <Text size="11px" className={`leading-none tracking-tight ${activeClasses}`}>
                {item.label}
              </Text>
            </div>
          );

          if (item.isExternal) {
            return (
              <a
                key={item.label}
                href={item.href}
                className="no-underline text-inherit"
                aria-label={item.label}
              >
                {content}
              </a>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.to || '/'}
              className="no-underline text-inherit"
              aria-label={item.label}
            >
              {content}
            </Link>
          );
        })}
      </Group>
    </Box>
  );
};
