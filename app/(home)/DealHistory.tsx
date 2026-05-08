import AssetTypeBadge from '@/components/AssetTypeBadge';
import { useContainerStyle } from '@/components/Container';
import { useFontSizeAll, useScaleSize, useSpacingAll } from '@/hooks/useDevice';
import { usePortfolioStore } from '@/store/portfolioStore';
import { formatCurrency, formatDate, formatNumber } from '@/utils/format';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Hash,
  Percent,
  TrendingDown,
  TrendingUp,
} from 'lucide-react-native';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../contexts/ThemeContext';

// ==================== ХЕЛПЕР ====================

function withOpacity(color: string, opacity: number): string {
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    const alpha = Math.round(opacity * 255)
      .toString(16)
      .padStart(2, '0');
    return `#${hex}${alpha}`;
  }
  if (color.startsWith('rgba')) {
    return color.replace(/,\s*[\d.]+\)$/, `, ${opacity})`);
  }
  if (color.startsWith('rgb(')) {
    return color.replace(')', `, ${opacity})`).replace('rgb(', 'rgba(');
  }
  return color;
}

// ==================== ОСНОВНОЙ КОМПОНЕНТ ====================

export default function DealHistoryScreen() {
  const { ticker, name } = useLocalSearchParams<{ ticker: string; name: string }>();
  const router = useRouter();
  const { state } = usePortfolioStore();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const { containerStyle } = useContainerStyle({ constrained: true, withPadding: true });
  const sp = useSpacingAll();
  const fs = useFontSizeAll();

  const iconSm = useScaleSize(11);
  const iconMd = useScaleSize(16);

  const openAsset = state.portfolio.find((a) => a.ticker === ticker);
  const closedAsset = state.closed.find((a) => a.ticker === ticker);

  const asset = openAsset ?? closedAsset;
  const isClosed = !!closedAsset;
  const deals = asset?.deals ?? [];
  const pnl = openAsset ? openAsset.pnl : closedAsset ? closedAsset.pnl : undefined;

  const sorted = [...deals].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalCommissions = deals.reduce(
    (s, d) => s + d.commission + d.exchangeCommission + d.clearingCommission,
    0
  );

  const dynamicStyles = useMemo(() => {
    return {
      root: { backgroundColor: theme.background },
      topGradient: {
        height: sp.xxl * 6,
      },
      scrollContent: {
        paddingTop: Math.max(insets.top, sp.lg),
        paddingBottom: insets.bottom + sp.xl,
      },
      header: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        gap: sp.md,
        paddingVertical: sp.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
      },
      ticker: {
        color: theme.textPrimary,
        fontSize: fs.xl,
        fontWeight: '700' as const,
      },
      assetName: {
        color: theme.textSecondary,
        fontSize: fs.sm,
        marginTop: sp.xs,
      },
      closedBadge: {
        paddingHorizontal: sp.sm,
        paddingVertical: 2,
        borderRadius: 999,
        backgroundColor: withOpacity(theme.textSecondary, 0.15),
        borderWidth: 1,
        borderColor: withOpacity(theme.textSecondary, 0.3),
      },
      closedBadgeText: {
        color: theme.textSecondary,
        fontSize: fs.xs,
      },
      backBtn: {
        padding: sp.md,
        borderRadius: sp.md,
        backgroundColor: theme.surface,
        borderWidth: 1,
        borderColor: theme.border,
      },
      statsRow: {
        flexDirection: 'row' as const,
        gap: sp.sm,
        paddingVertical: sp.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
      },
      statCard: {
        flex: 1,
        backgroundColor: theme.surface,
        borderRadius: sp.lg,
        borderWidth: 1,
        borderColor: theme.border,
        padding: sp.md,
        gap: sp.xs,
      },
      statLabel: {
        color: theme.textSecondary,
        fontSize: fs.xs,
        textTransform: 'uppercase' as const,
        letterSpacing: 0.8,
      },
      statValue: {
        color: theme.textPrimary,
        fontSize: fs.lg,
        fontWeight: '700' as const,
      },
      statValueAccent: {
        color: theme.accent,
        fontSize: fs.sm,
        fontWeight: '700' as const,
      },
      statValuePnl: {
        fontSize: fs.sm,
        fontWeight: '700' as const,
      },
      listContent: {
        paddingTop: sp.md,
        paddingBottom: sp.xxl,
        gap: sp.md,
      },
      dealCard: {
        borderRadius: sp.lg,
        borderWidth: 1,
        padding: sp.md,
      },
      dealCardBuy: {
        backgroundColor: withOpacity(theme.success, 0.08),
        borderColor: withOpacity(theme.success, 0.25),
      },
      dealCardSell: {
        backgroundColor: withOpacity(theme.error, 0.08),
        borderColor: withOpacity(theme.error, 0.25),
      },
      dealHeader: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        justifyContent: 'space-between' as const,
        marginBottom: sp.sm,
      },
      dealTypeRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        gap: sp.sm,
      },
      dealIcon: {
        padding: sp.xs,
        borderRadius: sp.sm,
      },
      dealIconBuy: {
        backgroundColor: withOpacity(theme.success, 0.2),
      },
      dealIconSell: {
        backgroundColor: withOpacity(theme.error, 0.2),
      },
      dealType: {
        fontSize: fs.sm,
        fontWeight: '600' as const,
      },
      dealDateRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        gap: sp.xs,
      },
      dealDate: {
        color: theme.textMuted,
        fontSize: fs.xs,
      },
      detailsGrid: {
        flexDirection: 'row' as const,
        flexWrap: 'wrap' as const,
        gap: sp.sm,
      },
      detailRow: {
        flexDirection: 'row' as const,
        alignItems: 'center' as const,
        gap: sp.xs,
        width: '47%' as const,
      },
      detailRowFull: {
        width: '100%' as const,
      },
      detailKey: {
        color: theme.textMuted,
        fontSize: fs.xs,
      },
      detailValue: {
        color: theme.textPrimary,
        fontSize: fs.xs,
        fontWeight: '500' as const,
        marginLeft: 'auto' as const,
      },
      detailValueAccent: {
        color: theme.accent,
        fontSize: fs.xs,
        fontWeight: '500' as const,
        marginLeft: 'auto' as const,
      },
      commSection: {
        marginTop: sp.sm,
        paddingTop: sp.sm,
        borderTopWidth: 1,
        borderTopColor: theme.borderSubtle,
        gap: sp.sm,
      },
      commTitle: {
        color: theme.textMuted,
        fontSize: fs.xs,
        textTransform: 'uppercase' as const,
        letterSpacing: 0.8,
      },
      commGrid: {
        flexDirection: 'row' as const,
        gap: sp.xs,
      },
      commCard: {
        flex: 1,
        backgroundColor: theme.surface,
        borderRadius: sp.md,
        padding: sp.sm,
        gap: 2,
        borderWidth: 1,
        borderColor: theme.border,
      },
      commCardLabel: {
        color: theme.textMuted,
        fontSize: 9,
      },
      commCardValue: {
        color: theme.textPrimary,
        fontSize: fs.xs,
        fontWeight: '500' as const,
      },
      commTotalRow: {
        flexDirection: 'row' as const,
        justifyContent: 'space-between' as const,
        alignItems: 'center' as const,
        paddingTop: sp.xs,
      },
      commTotalKey: {
        color: theme.textSecondary,
        fontSize: fs.xs,
      },
      commTotalValue: {
        color: theme.textPrimary,
        fontSize: fs.xs,
        fontWeight: '600' as const,
      },
      commGrandTotal: {
        color: theme.accent,
        fontSize: fs.xs,
        fontWeight: '600' as const,
      },
    } as const;
  }, [theme, sp, fs, insets.top, insets.bottom]);

  const getPnlColor = (val: number | undefined) => {
    if (val === undefined) return theme.textMuted;
    return val >= 0 ? theme.success : theme.error;
  };

  if (!asset) {
    return (
      <View style={[styles.root, dynamicStyles.root]}>
        <LinearGradient
          colors={[`${theme.gradientPrimaryStart}30`, 'transparent']}
          style={[styles.topGradient, dynamicStyles.topGradient]}
        />
        <ScrollView contentContainerStyle={dynamicStyles.scrollContent}>
          <View style={containerStyle}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={[styles.backBtn, dynamicStyles.backBtn]}
              activeOpacity={0.7}
            >
              <ArrowLeft size={iconMd} color={theme.controlIcon} />
            </TouchableOpacity>
            <Text style={dynamicStyles.ticker}>Актив не найден</Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.root, dynamicStyles.root]}>
      <LinearGradient
        colors={[`${theme.gradientPrimaryStart}30`, 'transparent']}
        style={[styles.topGradient, dynamicStyles.topGradient]}
      />
      <ScrollView
        contentContainerStyle={dynamicStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={containerStyle}>
          {/* Header */}
          <View style={dynamicStyles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={[styles.backBtn, dynamicStyles.backBtn]}
              activeOpacity={0.7}
            >
              <ArrowLeft size={iconMd} color={theme.controlIcon} />
            </TouchableOpacity>
            <View style={styles.headerLeft}>
              <View style={styles.headerTitleRow}>
                <Text style={dynamicStyles.ticker}>{ticker}</Text>
                {deals[0] && <AssetTypeBadge type={deals[0].assetType} small />}
                {isClosed && (
                  <View style={dynamicStyles.closedBadge}>
                    <Text style={dynamicStyles.closedBadgeText}>Закрыт</Text>
                  </View>
                )}
              </View>
              <Text style={dynamicStyles.assetName}>{name}</Text>
            </View>
          </View>

          {/* Stats */}
          <View style={dynamicStyles.statsRow}>
            <View style={dynamicStyles.statCard}>
              <Text style={dynamicStyles.statLabel}>Сделок</Text>
              <Text style={dynamicStyles.statValue}>{deals.length}</Text>
            </View>

            <View style={dynamicStyles.statCard}>
              <Text style={dynamicStyles.statLabel}>Комиссии</Text>
              <Text style={dynamicStyles.statValueAccent}>{formatCurrency(totalCommissions)}</Text>
            </View>

            <View style={dynamicStyles.statCard}>
              <Text style={dynamicStyles.statLabel}>P&L</Text>
              <Text style={[dynamicStyles.statValuePnl, { color: getPnlColor(pnl) }]}>
                {pnl !== undefined ? formatCurrency(pnl) : '—'}
              </Text>
            </View>
          </View>

          {/* Deal list */}
          <View style={dynamicStyles.listContent}>
            {sorted.map((deal) => {
              const isBuy = deal.type === 'buy';
              const totalComm = deal.commission + deal.exchangeCommission + deal.clearingCommission;
              const dealValue = deal.quantity * deal.price;

              return (
                <View
                  key={deal.id}
                  style={[
                    dynamicStyles.dealCard,
                    isBuy ? dynamicStyles.dealCardBuy : dynamicStyles.dealCardSell,
                  ]}
                >
                  {/* Deal header */}
                  <View style={dynamicStyles.dealHeader}>
                    <View style={dynamicStyles.dealTypeRow}>
                      <View
                        style={[
                          dynamicStyles.dealIcon,
                          isBuy ? dynamicStyles.dealIconBuy : dynamicStyles.dealIconSell,
                        ]}
                      >
                        {isBuy ? (
                          <TrendingUp size={iconSm} color={theme.success} />
                        ) : (
                          <TrendingDown size={iconSm} color={theme.error} />
                        )}
                      </View>
                      <Text
                        style={[
                          dynamicStyles.dealType,
                          { color: isBuy ? theme.success : theme.error },
                        ]}
                      >
                        {isBuy ? 'Покупка' : 'Продажа'}
                      </Text>
                    </View>

                    <View style={dynamicStyles.dealDateRow}>
                      <Calendar size={iconSm} color={theme.textMuted} />
                      <Text style={dynamicStyles.dealDate}>{formatDate(deal.date)}</Text>
                    </View>
                  </View>

                  {/* Детали сделки */}
                  <View style={dynamicStyles.detailsGrid}>
                    <View style={dynamicStyles.detailRow}>
                      <Hash size={iconSm} color={theme.textMuted} />
                      <Text style={dynamicStyles.detailKey}>Кол-во:</Text>
                      <Text style={dynamicStyles.detailValue}>
                        {formatNumber(deal.quantity, 0)}
                      </Text>
                    </View>

                    <View style={dynamicStyles.detailRow}>
                      <DollarSign size={iconSm} color={theme.textMuted} />
                      <Text style={dynamicStyles.detailKey}>Цена:</Text>
                      <Text style={dynamicStyles.detailValue}>{formatCurrency(deal.price)}</Text>
                    </View>

                    <View style={[dynamicStyles.detailRow, dynamicStyles.detailRowFull]}>
                      <DollarSign size={iconSm} color={theme.textMuted} />
                      <Text style={dynamicStyles.detailKey}>Сумма:</Text>
                      <Text style={dynamicStyles.detailValue}>{formatCurrency(dealValue)}</Text>
                    </View>

                    {deal.nkd > 0 && (
                      <View style={[dynamicStyles.detailRow, dynamicStyles.detailRowFull]}>
                        <Percent size={iconSm} color={theme.textMuted} />
                        <Text style={dynamicStyles.detailKey}>НКД (×кол-во):</Text>
                        <Text style={dynamicStyles.detailValueAccent}>
                          {formatCurrency(deal.nkd * deal.quantity)}
                        </Text>
                      </View>
                    )}
                  </View>

                  {/* Комиссии */}
                  <View style={dynamicStyles.commSection}>
                    <Text style={dynamicStyles.commTitle}>Комиссии</Text>

                    <View style={dynamicStyles.commGrid}>
                      <View style={dynamicStyles.commCard}>
                        <Text style={dynamicStyles.commCardLabel}>Брокер</Text>
                        <Text style={dynamicStyles.commCardValue}>
                          {formatCurrency(deal.commission)}
                        </Text>
                      </View>
                      <View style={dynamicStyles.commCard}>
                        <Text style={dynamicStyles.commCardLabel}>Биржа</Text>
                        <Text style={dynamicStyles.commCardValue}>
                          {formatCurrency(deal.exchangeCommission)}
                        </Text>
                      </View>
                      <View style={dynamicStyles.commCard}>
                        <Text style={dynamicStyles.commCardLabel}>Клир.</Text>
                        <Text style={dynamicStyles.commCardValue}>
                          {formatCurrency(deal.clearingCommission)}
                        </Text>
                      </View>
                    </View>

                    <View style={dynamicStyles.commTotalRow}>
                      <Text style={dynamicStyles.commTotalKey}>Итого комиссий:</Text>
                      <Text style={dynamicStyles.commTotalValue}>{formatCurrency(totalComm)}</Text>
                    </View>

                    {isBuy && (
                      <View style={dynamicStyles.commTotalRow}>
                        <Text style={dynamicStyles.commTotalKey}>Итого затрат:</Text>
                        <Text style={dynamicStyles.commGrandTotal}>
                          {formatCurrency(deal.totalCost)}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ==================== СТАТИЧЕСКИЕ СТИЛИ ====================

const styles = StyleSheet.create({
  root: { flex: 1 },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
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
  backBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
