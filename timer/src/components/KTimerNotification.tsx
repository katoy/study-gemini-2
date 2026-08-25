import { Alert, AlertProps, Box, Typography } from '@mui/material';
import { ReactNode } from 'react';
import {
  CheckCircle,
  WarningAmber,
  Error,
  Info,
} from '@mui/icons-material';

/**
 * K-timer デザインシステム準拠の通知コンポーネント
 *
 * 使用例：
 * - <KTimerNotification type="success">セッション完了！</KTimerNotification>
 * - <KTimerNotification type="warning">5分で休憩が終わります</KTimerNotification>
 * - <KTimerNotification type="error">エラーが発生しました</KTimerNotification>
 */

export type KTimerNotificationType = 'success' | 'warning' | 'error' | 'info';

interface KTimerNotificationProps extends Omit<AlertProps, 'severity'> {
  type?: KTimerNotificationType;
  children: ReactNode;
  title?: string;
  onClose?: () => void;
}

const typeConfig = {
  success: {
    icon: CheckCircle,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: '#10B981',
    color: '#86EFAC',
    textColor: '#DCFCE7',
  },
  warning: {
    icon: WarningAmber,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderColor: '#F59E0B',
    color: '#FCD34D',
    textColor: '#FEF3C7',
  },
  error: {
    icon: Error,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: '#EF4444',
    color: '#FCA5A5',
    textColor: '#FEE2E2',
  },
  info: {
    icon: Info,
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
    borderColor: '#06B6D4',
    color: '#22D3EE',
    textColor: '#CFFAFE',
  },
};

export const KTimerNotification = ({
  type = 'info',
  children,
  title,
  onClose,
  sx = {},
  ...props
}: KTimerNotificationProps) => {
  const config = typeConfig[type];
  const IconComponent = config.icon;

  return (
    <Box
      sx={{
        backgroundColor: config.backgroundColor,
        border: `1px solid ${config.borderColor}`,
        borderRadius: '8px',
        padding: '1rem',
        display: 'flex',
        gap: '1rem',
        alignItems: 'flex-start',
        ...sx,
      }}
    >
      {/* アイコン */}
      <Box
        sx={{
          color: config.color,
          display: 'flex',
          alignItems: 'center',
          marginTop: '0.125rem',
          minWidth: '24px',
        }}
      >
        <IconComponent sx={{ fontSize: '1.5rem' }} />
      </Box>

      {/* コンテンツ */}
      <Box sx={{ flex: 1 }}>
        {title && (
          <Typography
            sx={{
              fontSize: '0.875rem',
              fontWeight: 600,
              color: config.color,
              marginBottom: '0.25rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {title}
          </Typography>
        )}
        <Typography
          sx={{
            fontSize: '0.875rem',
            color: config.textColor,
            lineHeight: 1.5,
          }}
        >
          {children}
        </Typography>
      </Box>

      {/* クローズボタン */}
      {onClose && (
        <Box
          onClick={onClose}
          sx={{
            cursor: 'pointer',
            color: config.color,
            display: 'flex',
            alignItems: 'center',
            opacity: 0.6,
            transition: 'opacity 0.2s ease-in-out',
            '&:hover': {
              opacity: 1,
            },
            marginTop: '0.125rem',
          }}
        >
          ✕
        </Box>
      )}
    </Box>
  );
};

export default KTimerNotification;
