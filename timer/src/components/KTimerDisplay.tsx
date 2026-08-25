import { Box, Typography, LinearProgress, Stack } from '@mui/material';
import { ReactNode } from 'react';

/**
 * K-timer デザインシステム準拠のタイマー表示コンポーネント
 *
 * 使用例：
 * - <KTimerDisplay time={1250} totalTime={1500} mode="work" />
 * - <KTimerDisplay time={300} totalTime={300} mode="break" showProgress />
 */

export type KTimerMode = 'work' | 'break' | 'focus';

interface KTimerDisplayProps {
  /** 残り時間（秒） */
  time: number;
  /** 総時間（秒） */
  totalTime: number;
  /** モード */
  mode?: KTimerMode;
  /** プログレスバー表示 */
  showProgress?: boolean;
  /** 下部のサブテキスト */
  subtitle?: ReactNode;
  /** カスタムサイズ */
  size?: 'small' | 'medium' | 'large';
}

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

const modeConfig = {
  work: {
    color: '#3B82F6',       // Blue
    label: '作業中',
    lightBg: 'rgba(59, 130, 246, 0.1)',
  },
  break: {
    color: '#F59E0B',       // Amber
    label: '休憩中',
    lightBg: 'rgba(245, 158, 11, 0.1)',
  },
  focus: {
    color: '#8B5CF6',       // Purple
    label: 'フォーカスタイム',
    lightBg: 'rgba(139, 92, 246, 0.1)',
  },
};

const sizeConfig = {
  small: {
    fontSize: '2rem',
    progressHeight: 3,
  },
  medium: {
    fontSize: '4rem',
    progressHeight: 4,
  },
  large: {
    fontSize: '5rem',
    progressHeight: 6,
  },
};

export const KTimerDisplay = ({
  time,
  totalTime,
  mode = 'work',
  showProgress = true,
  subtitle,
  size = 'medium',
}: KTimerDisplayProps) => {
  const config = modeConfig[mode];
  const sizeStyle = sizeConfig[size];
  const progress = totalTime > 0 ? ((totalTime - time) / totalTime) * 100 : 0;

  return (
    <Stack spacing={2} sx={{ width: '100%', alignItems: 'center' }}>
      {/* タイマー表示 */}
      <Box
        sx={{
          textAlign: 'center',
          padding: '2rem',
          borderRadius: '12px',
          backgroundColor: config.lightBg,
          border: `2px solid ${config.color}`,
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontSize: sizeStyle.fontSize,
            fontFamily: '"JetBrains Mono", "Courier New", monospace',
            fontWeight: 700,
            color: config.color,
            letterSpacing: '0.1em',
            lineHeight: 1.1,
            transition: 'all 0.1s ease-out',
          }}
        >
          {formatTime(time)}
        </Typography>

        {/* モードラベル */}
        <Typography
          sx={{
            fontSize: '0.875rem',
            color: '#CBD5E1',
            marginTop: '0.5rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {config.label}
        </Typography>

        {/* サブテキスト */}
        {subtitle && (
          <Typography
            sx={{
              fontSize: '0.75rem',
              color: '#94A3B8',
              marginTop: '0.25rem',
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>

      {/* プログレスバー */}
      {showProgress && (
        <Box sx={{ width: '100%' }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: sizeStyle.progressHeight,
              borderRadius: '9999px',
              backgroundColor: 'rgba(71, 85, 105, 0.2)',
              '& .MuiLinearProgress-bar': {
                borderRadius: '9999px',
                backgroundColor: config.color,
                transition: 'width 0.1s linear',
              },
            }}
          />
        </Box>
      )}
    </Stack>
  );
};

export default KTimerDisplay;
