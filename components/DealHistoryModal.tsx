// components/DealHistoryModal.tsx
import {
  Calendar,
  DollarSign,
  Hash,
  Percent,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react-native';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Deal } from '../store/types';
import { formatCurrency, formatDate, formatNumber } from '../utils/format';
import AssetTypeBadge from './AssetTypeBadge';

interface Props {
  ticker: string;
  name: string;
  deals: Deal[];
  onClose: () => void;
  pnl?: number;
  isClosed?: boolean;
}

export default function DealHistoryModal({ ticker, name, deals, onClose, pnl, isClosed }: Props) {
  const sorted = [...deals].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalCommissions = deals.reduce(
    (s, d) => s + d.commission + d.exchangeCommission + d.clearingCommission,
    0
  );

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      {/* Backdrop */}
      <Pressable style={styles.backdrop} onPress={onClose} />

      {/* Sheet */}
      <View style={styles.sheet}>
        {/* Handle (только iOS) */}
        {Platform.OS === 'ios' && (
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>
        )}

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.headerTitleRow}>
              <Text style={styles.ticker}>{ticker}</Text>
              {deals[0] && <AssetTypeBadge type={deals[0].assetType} />}
              {isClosed && (
                <View style={styles.closedBadge}>
                  <Text style={styles.closedBadgeText}>Закрыт</Text>
                </View>
              )}
            </View>
            <Text style={styles.assetName}>{name}</Text>
          </View>

          <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.7}>
            <X size={20} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {/* Сделок */}
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Сделок</Text>
            <Text style={styles.statValueWhite}>{deals.length}</Text>
          </View>

          {/* Комиссии */}
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Комиссии</Text>
            <Text style={styles.statValueOrange}>{formatCurrency(totalCommissions)}</Text>
          </View>

          {/* P&L */}
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>P&L</Text>
            <Text
              style={[
                styles.statValuePnl,
                pnl !== undefined ? (pnl >= 0 ? styles.green : styles.red) : styles.muted,
              ]}
            >
              {pnl !== undefined ? formatCurrency(pnl) : '—'}
            </Text>
          </View>
        </View>

        {/* Deal list */}
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {sorted.map((deal) => {
            const isBuy = deal.type === 'buy';
            const totalComm = deal.commission + deal.exchangeCommission + deal.clearingCommission;
            const dealValue = deal.quantity * deal.price;

            return (
              <View
                key={deal.id}
                style={[styles.dealCard, isBuy ? styles.dealCardBuy : styles.dealCardSell]}
              >
                {/* Deal header */}
                <View style={styles.dealHeader}>
                  <View style={styles.dealTypeRow}>
                    <View
                      style={[styles.dealIcon, isBuy ? styles.dealIconBuy : styles.dealIconSell]}
                    >
                      {isBuy ? (
                        <TrendingUp size={14} color="#34d399" />
                      ) : (
                        <TrendingDown size={14} color="#f87171" />
                      )}
                    </View>
                    <Text style={[styles.dealType, isBuy ? styles.green : styles.red]}>
                      {isBuy ? 'Покупка' : 'Продажа'}
                    </Text>
                  </View>

                  <View style={styles.dealDateRow}>
                    <Calendar size={11} color="#64748b" />
                    <Text style={styles.dealDate}>{formatDate(deal.date)}</Text>
                  </View>
                </View>

                {/* Детали сделки */}
                <View style={styles.detailsGrid}>
                  {/* Кол-во */}
                  <View style={styles.detailRow}>
                    <Hash size={11} color="#475569" />
                    <Text style={styles.detailKey}>Кол-во:</Text>
                    <Text style={styles.detailValue}>{formatNumber(deal.quantity, 0)}</Text>
                  </View>

                  {/* Цена */}
                  <View style={styles.detailRow}>
                    <DollarSign size={11} color="#475569" />
                    <Text style={styles.detailKey}>Цена:</Text>
                    <Text style={styles.detailValue}>{formatCurrency(deal.price)}</Text>
                  </View>

                  {/* Сумма (на всю строку) */}
                  <View style={[styles.detailRow, styles.detailRowFull]}>
                    <DollarSign size={11} color="#475569" />
                    <Text style={styles.detailKey}>Сумма:</Text>
                    <Text style={styles.detailValue}>{formatCurrency(dealValue)}</Text>
                  </View>

                  {/* НКД */}
                  {deal.nkd > 0 && (
                    <View style={[styles.detailRow, styles.detailRowFull]}>
                      <Percent size={11} color="#475569" />
                      <Text style={styles.detailKey}>НКД (×кол-во):</Text>
                      <Text style={[styles.detailValue, styles.yellow]}>
                        {formatCurrency(deal.nkd * deal.quantity)}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Комиссии */}
                <View style={styles.commSection}>
                  <Text style={styles.commTitle}>Комиссии</Text>

                  <View style={styles.commGrid}>
                    <View style={styles.commCard}>
                      <Text style={styles.commCardLabel}>Брокер</Text>
                      <Text style={styles.commCardValue}>{formatCurrency(deal.commission)}</Text>
                    </View>
                    <View style={styles.commCard}>
                      <Text style={styles.commCardLabel}>Биржа</Text>
                      <Text style={styles.commCardValue}>
                        {formatCurrency(deal.exchangeCommission)}
                      </Text>
                    </View>
                    <View style={styles.commCard}>
                      <Text style={styles.commCardLabel}>Клир.</Text>
                      <Text style={styles.commCardValue}>
                        {formatCurrency(deal.clearingCommission)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.commTotalRow}>
                    <Text style={styles.commTotalKey}>Итого комиссий:</Text>
                    <Text style={styles.commTotalValue}>{formatCurrency(totalComm)}</Text>
                  </View>

                  {isBuy && (
                    <View style={styles.commTotalRow}>
                      <Text style={styles.commTotalKey}>Итого затрат:</Text>
                      <Text style={styles.commGrandTotal}>{formatCurrency(deal.totalCost)}</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </Modal>
  );
}

// ─────────────────────────────────────────────
// Стили
// ─────────────────────────────────────────────

const styles = StyleSheet.create({
  // Backdrop
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },

  // Sheet
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: '92%',
    backgroundColor: '#0f1117',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },

  // Handle
  handleRow: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 4,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  headerLeft: {
    flex: 1,
    gap: 6,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  ticker: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  closedBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: 'rgba(100,116,139,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(100,116,139,0.3)',
  },
  closedBadgeText: {
    color: '#94a3b8',
    fontSize: 11,
  },
  assetName: {
    color: '#94a3b8',
    fontSize: 13,
  },
  closeBtn: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  statLabel: {
    color: '#475569',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  statValueWhite: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  statValueOrange: {
    color: '#fb923c',
    fontSize: 13,
    fontWeight: '700',
  },
  statValuePnl: {
    fontSize: 13,
    fontWeight: '700',
  },

  // List
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },

  // Deal card
  dealCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  dealCardBuy: {
    backgroundColor: 'rgba(52,211,153,0.05)',
    borderColor: 'rgba(52,211,153,0.2)',
  },
  dealCardSell: {
    backgroundColor: 'rgba(248,113,113,0.05)',
    borderColor: 'rgba(248,113,113,0.2)',
  },

  // Deal header
  dealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dealTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dealIcon: {
    padding: 6,
    borderRadius: 8,
  },
  dealIconBuy: { backgroundColor: 'rgba(52,211,153,0.2)' },
  dealIconSell: { backgroundColor: 'rgba(248,113,113,0.2)' },
  dealType: {
    fontSize: 13,
    fontWeight: '600',
  },
  dealDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dealDate: {
    color: '#64748b',
    fontSize: 11,
  },

  // Details grid
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    width: '47%',
  },
  detailRowFull: {
    width: '100%',
  },
  detailKey: {
    color: '#94a3b8',
    fontSize: 11,
  },
  detailValue: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '500',
    marginLeft: 'auto',
  },

  // Commissions
  commSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    gap: 8,
  },
  commTitle: {
    color: '#475569',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  commGrid: {
    flexDirection: 'row',
    gap: 6,
  },
  commCard: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 10,
    padding: 8,
    gap: 2,
  },
  commCardLabel: {
    color: '#475569',
    fontSize: 9,
  },
  commCardValue: {
    color: '#fb923c',
    fontSize: 11,
    fontWeight: '500',
  },
  commTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  commTotalKey: {
    color: '#64748b',
    fontSize: 11,
  },
  commTotalValue: {
    color: '#fb923c',
    fontSize: 11,
    fontWeight: '600',
  },
  commGrandTotal: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
  },

  // Цвета
  green: { color: '#34d399' },
  red: { color: '#f87171' },
  yellow: { color: '#fde047' },
  muted: { color: '#64748b' },
});
