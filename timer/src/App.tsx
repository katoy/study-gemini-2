import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  TextField,
  Card,
  CardContent,
  Stack,
  IconButton,
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';
import { PlayArrow, Pause, Refresh } from '@mui/icons-material';

// --- Theme ---
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#90caf9' },
    secondary: { main: '#f48fb1' },
    background: { default: '#121212', paper: '#1e1e1e' },
  },
  shape: { borderRadius: 16 },
});

// --- Constants ---
const AUDIO_FREQ_START = 880;
const AUDIO_FREQ_END = 440;
const AUDIO_DURATION = 0.5;

// --- Components ---

/** 
 * タイマー表示コンポーネント
 */
const TimerDisplay = ({
  timeLeft,
  totalSeconds,
  mode
}: {
  timeLeft: number,
  totalSeconds: number,
  mode: 'work' | 'break'
}) => {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = totalSeconds > 0 ? ((totalSeconds - timeLeft) / totalSeconds) * 100 : 0;

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        value={Math.max(0, 100 - progress)}
        size={220}
        thickness={4}
        color={mode === 'work' ? 'primary' : 'secondary'}
        sx={{ transition: 'none' }} // 秒刻みの更新でのカクつき防止
      />
      <Box
        sx={{
          top: 0, left: 0, bottom: 0, right: 0,
          position: 'absolute',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <Typography variant="h2" component="div" fontWeight="medium" color="text.primary">
          {formatTime(timeLeft)}
        </Typography>
      </Box>
    </Box>
  );
};

/**
 * モード切替コンポーネント
 */
const ModeSelector = ({
  mode,
  onModeChange
}: {
  mode: 'work' | 'break',
  onModeChange: (m: 'work' | 'break') => void
}) => (
  <Stack direction="row" spacing={2}>
    <Button
      variant={mode === 'work' ? "contained" : "outlined"}
      onClick={() => onModeChange('work')}
      color="primary"
      disableElevation
    >
      作業
    </Button>
    <Button
      variant={mode === 'break' ? "contained" : "outlined"}
      onClick={() => onModeChange('break')}
      color="secondary"
      disableElevation
    >
      休憩
    </Button>
  </Stack>
);

/**
 * タイマー制御ボタン
 */
const TimerControls = ({
  isActive,
  onToggle,
  onReset,
  mode
}: {
  isActive: boolean,
  onToggle: () => void,
  onReset: () => void,
  mode: 'work' | 'break'
}) => (
  <Stack direction="row" spacing={2} alignItems="center">
    <Button
      variant="contained"
      size="large"
      startIcon={isActive ? <Pause /> : <PlayArrow />}
      onClick={onToggle}
      color={mode === 'work' ? 'primary' : 'secondary'}
      sx={{ px: 4, py: 1.5, borderRadius: 8 }}
    >
      {isActive ? '一時停止' : '開始'}
    </Button>
    <IconButton onClick={onReset} size="large" color="inherit" title="リセット">
      <Refresh />
    </IconButton>
  </Stack>
);

/**
 * 設定入力コンポーネント
 */
const TimerSettings = ({
  workTime,
  breakTime,
  onTimeChange
}: {
  workTime: number,
  breakTime: number,
  onTimeChange: (type: 'work' | 'break', value: string) => void
}) => (
  <Box sx={{ width: '100%', mt: 1 }}>
    <Typography variant="subtitle2" gutterBottom color="text.secondary">設定 (分)</Typography>
    <Stack direction="row" spacing={2}>
      <TextField
        label="作業時間"
        type="number"
        value={workTime}
        onChange={(e) => onTimeChange('work', e.target.value)}
        size="small"
        fullWidth
        inputProps={{ min: 1 }}
      />
      <TextField
        label="休憩時間"
        type="number"
        value={breakTime}
        onChange={(e) => onTimeChange('break', e.target.value)}
        size="small"
        fullWidth
        inputProps={{ min: 1 }}
      />
    </Stack>
  </Box>
);

// --- Helper Functions ---

/**
 * モードと時間設定に基づいて秒数を計算する
 */
const calculateTotalSeconds = (mode: 'work' | 'break', workTime: number, breakTime: number): number => {
  return (mode === 'work' ? workTime : breakTime) * 60;
};

// --- Custom Hooks ---

/**
 * タイマーロジック
 */
function useTimer() {
  const [workTime, setWorkTime] = useState(25);
  const [breakTime, setBreakTime] = useState(5);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  // 精度向上のための内部状態
  const startTimeRef = useRef<number | null>(null);
  const remainingAtStartRef = useRef<number>(25 * 60);
  const audioContextRef = useRef<AudioContext | null>(null);

  const totalSeconds = useMemo(() => calculateTotalSeconds(mode, workTime, breakTime), [mode, workTime, breakTime]);

  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        audioContextRef.current = new AudioContextClass();
      }
    }
  }, []);

  const playSound = useCallback(() => {
    initAudio();
    const ctx = audioContextRef.current;
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(AUDIO_FREQ_START, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(AUDIO_FREQ_END, ctx.currentTime + AUDIO_DURATION);

    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + AUDIO_DURATION);

    oscillator.start();
    oscillator.stop(ctx.currentTime + AUDIO_DURATION);
  }, [initAudio]);

  useEffect(() => {
    let intervalId: number;

    if (isActive) {
      startTimeRef.current = performance.now();
      remainingAtStartRef.current = timeLeft;

      intervalId = window.setInterval(() => {
        const now = performance.now();
        const elapsedSeconds = Math.floor((now - (startTimeRef.current || now)) / 1000);
        const nextTime = Math.max(0, remainingAtStartRef.current - elapsedSeconds);

        setTimeLeft(nextTime);

        if (nextTime === 0) {
          setIsActive(false);
          playSound();
          clearInterval(intervalId);
        }
      }, 100); // 100ms 周期でチェックすることで 1 秒のズレを最小化
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isActive, playSound, timeLeft]);

  const toggleTimer = () => {
    initAudio(); // ユーザー操作時に AudioContext を初期化/再開（ブラウザポリシー対策）
    setIsActive(prev => !prev);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(totalSeconds);
  };

  const handleModeChange = (newMode: 'work' | 'break') => {
    setMode(newMode);
    setIsActive(false);
    const newTotal = calculateTotalSeconds(newMode, workTime, breakTime);
    setTimeLeft(newTotal);
  };

  const handleTimeSettingChange = (type: 'work' | 'break', value: string) => {
    const numValue = parseInt(value, 10);
    if (isNaN(numValue) || numValue <= 0) return;

    if (type === 'work') {
      setWorkTime(numValue);
      if (mode === 'work' && !isActive) setTimeLeft(numValue * 60);
    } else {
      setBreakTime(numValue);
      if (mode === 'break' && !isActive) setTimeLeft(numValue * 60);
    }
  };

  return {
    timeLeft,
    totalSeconds,
    mode,
    isActive,
    workTime,
    breakTime,
    toggleTimer,
    resetTimer,
    handleModeChange,
    handleTimeSettingChange
  };
}

// --- Main App ---

function App() {
  const {
    timeLeft,
    totalSeconds,
    mode,
    isActive,
    workTime,
    breakTime,
    toggleTimer,
    resetTimer,
    handleModeChange,
    handleTimeSettingChange
  } = useTimer();

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        bgcolor: 'background.default',
        background: 'radial-gradient(circle at center, #1e1e1e 0%, #121212 100%)',
        p: 2
      }}>
        <Card sx={{
          minWidth: 320,
          maxWidth: 450,
          width: '100%',
          borderRadius: 6,
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          overflow: 'visible'
        }}>
          <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, p: 4 }}>
            <Typography variant="h4" component="h1" fontWeight="800" letterSpacing={1} color="primary">
              POMODORO
            </Typography>

            <ModeSelector mode={mode} onModeChange={handleModeChange} />

            <TimerDisplay timeLeft={timeLeft} totalSeconds={totalSeconds} mode={mode} />

            <TimerControls
              isActive={isActive}
              onToggle={toggleTimer}
              onReset={resetTimer}
              mode={mode}
            />

            <TimerSettings
              workTime={workTime}
              breakTime={breakTime}
              onTimeChange={handleTimeSettingChange}
            />
          </CardContent>
        </Card>
      </Box>
    </ThemeProvider>
  );
}

export default App;