/**
 * @file DeviceProvider.tsx
 * @version 3.0.0
 */

import { BP, IS_ANDROID, IS_DESKTOP, IS_IOS, IS_WEB } from '@/constants/device';
import type { DeviceInfo, DeviceType, Orientation } from '@/types/device.types';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FC,
  type ReactNode,
} from 'react';
import { Dimensions, type ScaledSize } from 'react-native';

// ==================== HELPERS ====================

// min = shortest side, max = longest side (both in logical pixels).
// Ranges (non-overlapping, exhaustive):
//   small_phone : min < 375
//   phone       : 375 ≤ min < 600
//   foldable    : 600 ≤ min < 720
//   tablet_small: 720 ≤ min < 900
//   tablet_large: 900 ≤ min
const getType = (min: number, _max: number): DeviceType => {
  if (IS_DESKTOP) return 'desktop';
  if (min < BP.SMALL_PHONE) return 'small_phone';
  if (min < BP.PHONE) return 'phone';
  if (min < BP.FOLDABLE_MAX) return 'foldable';
  if (min < BP.TABLET_SMALL) return 'tablet_small';
  return 'tablet_large';
};

const getOrientation = (w: number, h: number): Orientation => (w >= h ? 'landscape' : 'portrait');

const buildInfo = (dim: ScaledSize): DeviceInfo => {
  const { width, height } = dim;
  const min = Math.min(width, height);
  const max = Math.max(width, height);
  const type = getType(min, max);
  const orientation = getOrientation(width, height);

  return {
    type,
    isSmallPhone: type === 'small_phone',
    isPhone: type === 'phone' || type === 'small_phone',
    isFoldable: type === 'foldable',
    isTablet: type === 'tablet_small' || type === 'tablet_large',
    isDesktop: type === 'desktop',

    orientation,
    isPortrait: orientation === 'portrait',
    isLandscape: orientation === 'landscape',

    width,
    height,

    isIOS: IS_IOS,
    isAndroid: IS_ANDROID,
    isWeb: IS_WEB,
  };
};

// ==================== SSR FALLBACK ====================

// ✅ Правильная проверка для React Native Web + Next.js
const SSR_DIM: ScaledSize = {
  width: 390,
  height: 844,
  scale: 1,
  fontScale: 1,
};

const getInitial = (): ScaledSize => {
  try {
    // В React Native window не существует — используем Dimensions
    const dim = Dimensions.get('screen');
    // Проверяем что получили реальные значения (не 0)
    if (dim.width > 0) return dim;
    return SSR_DIM;
  } catch {
    return SSR_DIM;
  }
};

// ==================== CONTEXT ====================

const DeviceContext = createContext<DeviceInfo | null>(null);

// ==================== PROVIDER ====================

/**
 * Подключить ОДИН РАЗ в корне приложения
 *
 * @example
 * // app/_layout.tsx
 * export default function RootLayout() {
 *   return (
 *     <DeviceProvider>
 *       <SafeAreaProvider>
 *         <Stack />
 *       </SafeAreaProvider>
 *     </DeviceProvider>
 *   );
 * }
 */
export const DeviceProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [dim, setDim] = useState<ScaledSize>(getInitial);

  useEffect(() => {
    // Синхронизируем после mount (актуально для SSR)
    const current = Dimensions.get('screen');
    if (current.width !== dim.width || current.height !== dim.height) {
      setDim(current);
    }

    const sub = Dimensions.addEventListener('change', ({ screen }) => {
      setDim(screen);
    });

    return () => sub.remove();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const info = useMemo(() => buildInfo(dim), [dim]);

  return <DeviceContext.Provider value={info}>{children}</DeviceContext.Provider>;
};

// ==================== BASE HOOK ====================

export const useDeviceContext = (): DeviceInfo => {
  const ctx = useContext(DeviceContext);

  if (__DEV__ && !ctx) {
    throw new Error(
      '[useDevice] Оберни приложение в <DeviceProvider>\n' +
        'app/_layout.tsx → <DeviceProvider><App /></DeviceProvider>'
    );
  }

  return ctx!;
};
