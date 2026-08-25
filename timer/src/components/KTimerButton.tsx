import { Button, ButtonProps } from '@mui/material';
import { ReactNode } from 'react';

/**
 * K-timer デザインシステム準拠のボタンコンポーネント
 *
 * 使用例：
 * - <KTimerButton variant="primary">開始</KTimerButton>
 * - <KTimerButton variant="success" size="large">完了</KTimerButton>
 * - <KTimerButton variant="outline">キャンセル</KTimerButton>
 */

export type KTimerButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'outline' | 'ghost';
export type KTimerButtonSize = 'small' | 'medium' | 'large';

interface KTimerButtonProps extends Omit<ButtonProps, 'variant' | 'size'> {
  variant?: KTimerButtonVariant;
  size?: KTimerButtonSize;
  children: ReactNode;
  fullWidth?: boolean;
}

const variantStyles = {
  primary: {
    backgroundColor: '#3B82F6',
    color: '#FFFFFF',
    '&:hover': {
      backgroundColor: '#2563EB',
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },
    '&:active': {
      backgroundColor: '#1E40AF',
      transform: 'translateY(0)',
    },
  },
  secondary: {
    backgroundColor: 'transparent',
    color: '#3B82F6',
    border: '1.5px solid #3B82F6',
    '&:hover': {
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      borderColor: '#2563EB',
    },
  },
  success: {
    backgroundColor: '#10B981',
    color: '#FFFFFF',
    '&:hover': {
      backgroundColor: '#059669',
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },
  },
  warning: {
    backgroundColor: '#F59E0B',
    color: '#FFFFFF',
    '&:hover': {
      backgroundColor: '#D97706',
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },
  },
  outline: {
    backgroundColor: 'transparent',
    color: '#CBD5E1',
    border: '1.5px solid #CBD5E1',
    '&:hover': {
      backgroundColor: 'rgba(203, 213, 225, 0.1)',
      borderColor: '#3B82F6',
      color: '#3B82F6',
    },
  },
  ghost: {
    backgroundColor: 'transparent',
    color: '#3B82F6',
    '&:hover': {
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
    },
  },
};

const sizeStyles = {
  small: {
    padding: '0.5rem 1rem',
    fontSize: '0.875rem',
    fontWeight: 600,
  },
  medium: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    fontWeight: 600,
  },
  large: {
    padding: '1rem 2rem',
    fontSize: '1.125rem',
    fontWeight: 600,
  },
};

export const KTimerButton = ({
  variant = 'primary',
  size = 'medium',
  children,
  fullWidth = false,
  sx = {},
  ...props
}: KTimerButtonProps) => {
  return (
    <Button
      {...props}
      sx={{
        ...variantStyles[variant],
        ...sizeStyles[size],
        borderRadius: '8px',
        textTransform: 'none',
        transition: 'all 0.2s ease-in-out',
        width: fullWidth ? '100%' : 'auto',
        ...sx,
      }}
    >
      {children}
    </Button>
  );
};

export default KTimerButton;
