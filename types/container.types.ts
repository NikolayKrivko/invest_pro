/**
 * @file types/container.types.ts
 * @description Types for the Container layout component.
 * @created 2026-05-05
 */

import type { ViewProps } from 'react-native';

// ==================== CONTAINER ====================

export interface ContainerProps extends ViewProps {
  constrained?: boolean;
  withPadding?: boolean;
  maxWidth?: number;
  children: React.ReactNode;
}
