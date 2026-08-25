import { Card, CardContent, CardProps, Stack, Box } from '@mui/material';
import { ReactNode } from 'react';

/**
 * K-timer デザインシステム準拠のカードコンポーネント
 *
 * 使用例：
 * - <KTimerCard>コンテンツ</KTimerCard>
 * - <KTimerCard variant="elevated">詳細情報</KTimerCard>
 */

export type KTimerCardVariant = 'default' | 'elevated' | 'outlined';

interface KTimerCardProps extends Omit<CardProps, 'variant'> {
  variant?: KTimerCardVariant;
  children: ReactNode;
  padding?: 'small' | 'medium' | 'large';
  centered?: boolean;
}

const variantStyles = {
  default: {
    backgroundColor: '#1E293B',
    border: '1px solid rgba(71, 85, 105, 0.2)',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  },
  elevated: {
    backgroundColor: '#1E293B',
    border: 'none',
    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  },
  outlined: {
    backgroundColor: 'transparent',
    border: '2px solid #3B82F6',
    boxShadow: 'none',
  },
};

const paddingStyles = {
  small: '1rem',
  medium: '1.5rem',
  large: '2rem',
};

export const KTimerCard = ({
  variant = 'default',
  children,
  padding = 'medium',
  centered = false,
  sx = {},
  ...props
}: KTimerCardProps) => {
  return (
    <Card
      {...props}
      sx={{
        ...variantStyles[variant],
        borderRadius: '12px',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.15)',
        },
        ...sx,
      }}
    >
      <CardContent
        sx={{
          padding: paddingStyles[padding],
          display: centered ? 'flex' : 'block',
          flexDirection: centered ? 'column' : undefined,
          alignItems: centered ? 'center' : undefined,
          justifyContent: centered ? 'center' : undefined,
          '&:last-child': {
            paddingBottom: paddingStyles[padding],
          },
        }}
      >
        {children}
      </CardContent>
    </Card>
  );
};

export default KTimerCard;
