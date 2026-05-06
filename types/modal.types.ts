/**
 * @file types/modal.types.ts
 * @description Shared types for all modal windows.
 *              Moved from components/modals/types.ts to types/ folder
 *              to follow project architecture conventions.
 * @created 2026-05-05
 */

// ==================== BASE ====================

/** Common props for every modal */
export interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ==================== OPTION CARD ====================

/** A single selectable option rendered inside OptionGrid */
export interface OptionItem<TId extends string = string> {
  /** Unique identifier used for selection comparison */
  id: TId;
  /** Primary label displayed on the card */
  label: string;
  /** Optional secondary label (subtitle / greeting) */
  sublabel?: string;
  /** Icon component or any renderable node */
  icon?: React.ReactNode;
  /** Tint color applied to the icon when NOT selected */
  iconColor?: string;
}

/** Props passed to OptionCard */
export interface OptionCardProps<TId extends string = string> {
  item: OptionItem<TId>;
  isSelected: boolean;
  onPress: (id: TId) => void;
  /** Minimum height of the card */
  minHeight?: number;
}

/** Props passed to OptionGrid */
export interface OptionGridProps<TId extends string = string> {
  items: OptionItem<TId>[];
  selectedId: TId;
  onSelect: (id: TId) => void;
  /** Extra content rendered below the grid (e.g. preview box) */
  footer?: React.ReactNode;
}

// ==================== MODAL SHELL ====================

/** Props for the ModalShell wrapper */
export interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}
