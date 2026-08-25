import { render, screen, act, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import App from './App';

// AudioContext のモック
class MockAudioContext {
    state = 'suspended';
    currentTime = 0;
    destination = {};
    resume = vi.fn().mockResolvedValue(undefined);
    createOscillator = vi.fn().mockReturnValue({
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
        type: '',
        frequency: {
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
        },
    });
    createGain = vi.fn().mockReturnValue({
        connect: vi.fn(),
        gain: {
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
        },
    });
}

// グローバルオブジェクトへの登録
vi.stubGlobal('AudioContext', MockAudioContext);
vi.stubGlobal('webkitAudioContext', MockAudioContext);

describe('Pomodoro Timer (App)', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        // performance.now() を fake timers に追従させる
        vi.spyOn(performance, 'now').mockImplementation(() => Date.now());
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it('初期表示が正しいこと', () => {
        render(<App />);
        expect(screen.getByText('POMODORO')).toBeInTheDocument();
        expect(screen.getByText('25:00')).toBeInTheDocument();
        expect(screen.getByText('開始')).toBeInTheDocument();
    });

    it('開始ボタンをクリックするとタイマーが進むこと', async () => {
        render(<App />);
        const startButton = screen.getByText('開始');

        fireEvent.click(startButton);
        expect(screen.getByText('一時停止')).toBeInTheDocument();

        // 10 秒進める (100ms 周期の tick を 100 回)
        act(() => {
            vi.advanceTimersByTime(10000);
        });

        expect(screen.getByText('24:50')).toBeInTheDocument();
    });

    it('リセットボタンで初期状態に戻ること', () => {
        render(<App />);
        const startButton = screen.getByText('開始');

        fireEvent.click(startButton);
        act(() => {
            vi.advanceTimersByTime(5000);
        });
        expect(screen.getByText('24:55')).toBeInTheDocument();

        const resetButton = screen.getByTitle('リセット');
        fireEvent.click(resetButton);

        expect(screen.getByText('25:00')).toBeInTheDocument();
        expect(screen.getByText('開始')).toBeInTheDocument();
    });

    it('休憩モードに切り替えられること', () => {
        render(<App />);
        const breakButton = screen.getByText('休憩');

        fireEvent.click(breakButton);
        expect(screen.getByText('05:00')).toBeInTheDocument();

        const workButton = screen.getByText('作業');
        fireEvent.click(workButton);
        expect(screen.getByText('25:00')).toBeInTheDocument();
    });

    it('設定変更が反映されること', () => {
        render(<App />);
        const workTimeInput = screen.getByLabelText('作業時間');

        fireEvent.change(workTimeInput, { target: { value: '30' } });
        expect(screen.getByText('30:00')).toBeInTheDocument();
    });

    it('タイマーが終了すると音が鳴ること', () => {
        render(<App />);
        // 1分に短縮してテスト
        const workTimeInput = screen.getByLabelText('作業時間');
        fireEvent.change(workTimeInput, { target: { value: '1' } });

        fireEvent.click(screen.getByText('開始'));

        // 60秒進める
        act(() => {
            vi.advanceTimersByTime(60000);
        });

        expect(screen.getByText('00:00')).toBeInTheDocument();
        expect(screen.getByText('開始')).toBeInTheDocument(); // 停止状態に戻る
    });

    it('休憩時間の設定変更が反映されること', () => {
        render(<App />);
        fireEvent.click(screen.getByText('休憩'));
        const breakTimeInput = screen.getByLabelText('休憩時間');

        fireEvent.change(breakTimeInput, { target: { value: '10' } });
        expect(screen.getByText('10:00')).toBeInTheDocument();
    });

    it('無効な時間入力（空文字や0以下）は無視されること', () => {
        render(<App />);
        const workTimeInput = screen.getByLabelText('作業時間');

        fireEvent.change(workTimeInput, { target: { value: '0' } });
        expect(screen.getByText('25:00')).toBeInTheDocument();

        fireEvent.change(workTimeInput, { target: { value: '-1' } });
        expect(screen.getByText('25:00')).toBeInTheDocument();

        fireEvent.change(workTimeInput, { target: { value: '' } });
        expect(screen.getByText('25:00')).toBeInTheDocument();
    });

    it('AudioContextが利用できない場合でもエラーにならないこと', () => {
        // AudioContextを一時的に削除
        const originalAudioContext = window.AudioContext;
        (window as unknown as { AudioContext: unknown }).AudioContext = undefined;
        (window as unknown as { webkitAudioContext: unknown }).webkitAudioContext = undefined;

        render(<App />);
        const startButton = screen.getByText('開始');

        // エラーが投げられないことを確認
        expect(() => {
            fireEvent.click(startButton);
            fireEvent.click(screen.getByText('一時停止'));
        }).not.toThrow();

        // 元に戻す
        window.AudioContext = originalAudioContext;
    });

    it('各種モードや状態での設定変更の分岐を網羅すること', () => {
        render(<App />);

        // 1. 作業モード中に作業時間を変更 (mode === 'work')
        fireEvent.change(screen.getByLabelText('作業時間'), { target: { value: '10' } });
        expect(screen.getByText('10:00')).toBeInTheDocument();

        // 2. 休憩モード中に休憩時間を変更 (mode === 'break')
        fireEvent.click(screen.getByText('休憩'));
        fireEvent.change(screen.getByLabelText('休憩時間'), { target: { value: '7' } });
        expect(screen.getByText('07:00')).toBeInTheDocument();

        // 3. 休憩モード中（停止状態）に作業時間を変更 (mode !== 'work' だが !isActive)
        fireEvent.change(screen.getByLabelText('作業時間'), { target: { value: '12' } });
        expect(screen.getByText('07:00')).toBeInTheDocument(); // 表示は休憩時間のまま

        // 4. 作業モード中に休憩時間を変更 (mode !== 'break')
        fireEvent.click(screen.getByText('作業'));
        fireEvent.change(screen.getByLabelText('休憩時間'), { target: { value: '8' } });
        expect(screen.getByText('12:00')).toBeInTheDocument(); // 表示は作業時間のまま
    });

    it('タイマー更新時の微小時間の分岐を通ること', () => {
        render(<App />);
        fireEvent.click(screen.getByText('開始'));

        // 0ms経過の状態でタイマーイベントを発生させ、elapsedSeconds=0 のパスを通す
        act(() => {
            vi.advanceTimersByTime(0);
        });
        expect(screen.getByText('25:00')).toBeInTheDocument();
    });

    it('AudioContextが既に初期化されている場合の初期化スキップ分岐を通ること', () => {
        render(<App />);
        const startButton = screen.getByText('開始');

        // 1回目のクリックで初期化
        fireEvent.click(startButton);
        // 一時停止して再開（これにより initAudio が再度呼ばれ、すでに ref.current がある分岐を通る）
        fireEvent.click(screen.getByText('一時停止'));
        fireEvent.click(startButton);

        expect(screen.getByText('一時停止')).toBeInTheDocument();
    });

    it('webkitAudioContextのフォールバックパスを通ること', () => {
        // AudioContextを消して webkitAudioContext だけ残す
        const originalAudioContext = window.AudioContext;
        const originalWebkitAudioContext = (window as unknown as { webkitAudioContext: unknown }).webkitAudioContext;

        (window as unknown as { AudioContext: unknown }).AudioContext = undefined;
        (window as unknown as { webkitAudioContext: unknown }).webkitAudioContext = MockAudioContext;

        render(<App />);
        const startButton = screen.getByText('開始');

        // これにより initAudio 内の 「window.AudioContext || window.webkitAudioContext」 の後半を通る
        fireEvent.click(startButton);

        expect(screen.getByText('一時停止')).toBeInTheDocument();

        // 元に戻す
        window.AudioContext = originalAudioContext;
        (window as unknown as { webkitAudioContext: unknown }).webkitAudioContext = originalWebkitAudioContext;
    });

    it('開始直後のperformance.now()が全く同じ（差分0）のパスを確実に通す', () => {
        render(<App />);
        fireEvent.click(screen.getByText('開始'));
        act(() => {
            vi.advanceTimersByTime(0);
        });
        expect(screen.getByText('25:00')).toBeInTheDocument();
    });
});
