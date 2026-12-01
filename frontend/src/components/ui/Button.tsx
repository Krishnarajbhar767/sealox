import { Button as MantineButton, type ButtonProps } from '@mantine/core';
import type React from 'react';

type Prop = {
  variant?: 'green' | 'white';
  varient?: 'green' | 'white'; // Backwards compatibility for existing usages
  children: React.ReactNode;
} & Omit<ButtonProps, 'variant'> &
  React.ComponentPropsWithoutRef<'button'>;

export default function Button({
  variant,
  varient,
  children,
  style,
  className,
  ...props
}: Readonly<Prop>) {
  const activeVariant = variant ?? varient ?? 'green';
  const isGreen = activeVariant === 'green';

  return (
    <MantineButton
      className={`active:scale-[0.98] transition-all duration-150 select-none ${className || ''}`}
      style={{
        borderRadius: 8,
        fontWeight: 600,
        fontSize: '14px',
        ...(isGreen
          ? {
              backgroundColor: '#155C48',
              backgroundImage: 'linear-gradient(135deg, #155C48 0%, #439951 100%)',
              border: 'none',
              color: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(21, 92, 72, 0.2)',
            }
          : {
              backgroundColor: '#FFFFFF',
              color: '#1F2937',
              border: '1px solid #E5E7EB',
              boxShadow: '0 1px 4px rgba(0, 0, 0, 0.04)',
            }),
        ...(style as Record<string, unknown>),
      }}
      miw={props.miw ?? { base: 'auto', sm: 140 }}
      mih={props.mih ?? 44}
      {...props}
    >
      {children}
    </MantineButton>
  );
}
