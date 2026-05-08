import AssetTypeBadge from '@/components/AssetTypeBadge';
import { useContainerStyle } from '@/components/Container';
import { useFontSizeAll, useScaleSize, useSpacingAll } from '@/hooks/useDevice';
import { usePortfolioStore } from '@/store/portfolioStore';
import { formatCurrency, formatNumber, formatPercent } from '@/utils/format';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import {
  BarChart3,
  ChevronRight,
  PieChart,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react-native';
import { MotiText, MotiView } from 'moti';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../contexts/ThemeContext';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { state } = usePortfolioStore();
  const { portfolio } = state;
  const sp = useSpacingAll();
  const fs = useFontSizeAll();
  const insets = useSafeAreaInsets();
  const { containerStyle } = useContainerStyle({
    constrained: true,
    withPadding: false,
  });
  const router = useRouter();

  const [showChart, setShowChart] = useState(false);

  const totalValue = portfolio.reduce((s, a) => s + a.totalValue, 0);
  const totalCost = portfolio.reduce((s, a) => s + a.avgPrice * a.quantity, 0);
  const totalPnl = totalValue - totalCost;
  const totalPnlPercent = totalCost !== 0 ? (totalPnl / totalCost) * 100 : 0;

  const pnlPositiveTotal = totalPnl >= 0;

  const avatarSize = useScaleSize(40);
  const iconSizeSm = useScaleSize(12);
  const iconSizeMd = useScaleSize(15);
  const iconSizeLg = useScaleSize(32);
  const iconSizeMini = useScaleSize(11);
  const iconSizeChevron = useScaleSize(14);
  const iconSizePie = useScaleSize(20);

  const chartColors = useMemo(
    () => [
      theme.accent,
      theme.success,
      theme.error,
      theme.colorAmber,
      theme.colorIndigo,
      theme.gradientPrimaryEnd,
    ],
    [theme]
  );

  const dynamicStyles = useMemo(() => {
    const totalPnlColor = pnlPositiveTotal ? theme.success : theme.error;

    return {
      root: { backgroundColor: theme.background },
      topGradient: {
        height: sp.xxl * 12,
      },
      scrollContent: {
        paddingTop: Math.max(insets.top, sp.lg),
        paddingBottom: insets.bottom + sp.xxl * 3,
      },
      header: {
        paddingHorizontal: sp.lg,
        paddingTop: sp.xxl,
        paddingBottom: sp.md,
      },
      labelSmall: {
        color: theme.textSecondary,
        fontSize: fs.xs,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        fontWeight: '500',
      },
      totalValue: {
        color: theme.textPrimary,
        fontSize: Math.round(fs.xxl * 1.25),
        fontWeight: '900',
        letterSpacing: -0.5,
        marginTop: sp.xs,
      },
      titleUnderline: {
        width: sp.xxl * 1.5,
        height: sp.xs + 2,
        marginTop: sp.sm,
        borderRadius: sp.xs,
      },
      pnlRow: { flexDirection: 'row', alignItems: 'center', gap: sp.sm, marginTop: sp.sm },
      pnlAmount: { fontSize: fs.md, fontWeight: '600', color: totalPnlColor },
      pnlPercent: { fontSize: fs.sm, opacity: 0.8, color: totalPnlColor },
      chartBtn: {
        padding: sp.md,
        borderRadius: sp.lg,
        borderWidth: 1,
        borderColor: theme.border,
        backgroundColor: theme.surface,
      },
      chartBtnActive: {
        borderColor: `${theme.accent}66`,
        backgroundColor: theme.accentBg,
      },
      statsRow: { flexDirection: 'row', gap: sp.sm },
      statCard: {
        flex: 1,
        backgroundColor: theme.surface,
        borderWidth: 1,
        borderColor: theme.border,
        borderRadius: sp.lg,
        padding: sp.md,
      },
      statLabelRow: { flexDirection: 'row', alignItems: 'center', gap: sp.xs, marginBottom: sp.sm },
      statLabel: {
        color: theme.textSecondary,
        fontSize: fs.xs,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
      },
      statValueWhite: { color: theme.textPrimary, fontSize: fs.lg, fontWeight: '700' },
      statValueBlue: { color: theme.accent, fontSize: fs.sm, fontWeight: '700' },
      statValuePnl: { fontSize: fs.sm, fontWeight: '700', color: totalPnlColor },
      chartCard: {
        marginTop: sp.md,
        backgroundColor: theme.surface,
        borderWidth: 1,
        borderColor: theme.border,
        borderRadius: sp.lg,
        padding: sp.md,
      },
      chartTitle: {
        color: theme.textSecondary,
        fontSize: fs.xs,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: sp.md,
      },
      compositeBar: {
        flexDirection: 'row',
        height: 10,
        borderRadius: sp.sm,
        overflow: 'hidden',
        backgroundColor: theme.controlBg,
        marginBottom: sp.md,
      },
      legend: { flexDirection: 'row', flexWrap: 'wrap', gap: sp.sm, justifyContent: 'center' },
      legendItem: { flexDirection: 'row', alignItems: 'center', gap: sp.xs },
      legendDot: { width: 8, height: 8, borderRadius: 4 },
      legendTicker: { color: theme.textSecondary, fontSize: fs.xs },
      legendPct: { color: theme.textMuted, fontSize: fs.xs },
      listContent: {
        paddingHorizontal: sp.lg,
        paddingTop: sp.sm,
        paddingBottom: sp.xl,
        gap: sp.sm,
      },
      emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: sp.xxl * 2.5 },
      emptyIcon: {
        padding: sp.md,
        borderRadius: sp.lg,
        backgroundColor: theme.surface,
        marginBottom: sp.md,
      },
      emptyTitle: { color: theme.textSecondary, fontSize: fs.md, fontWeight: '600' },
      emptySubtitle: { color: theme.textMuted, fontSize: fs.sm, marginTop: sp.xs },
      assetCard: {
        backgroundColor: theme.surface,
        borderWidth: 1,
        borderColor: theme.border,
        borderRadius: sp.lg,
        padding: sp.md,
      },
      assetRow: { flexDirection: 'row', alignItems: 'flex-start', gap: sp.md },
      assetInfo: { flex: 1, minWidth: 0 },
      assetTitleRow: { flexDirection: 'row', alignItems: 'center', gap: sp.md, flexWrap: 'wrap' },
      assetTicker: { color: theme.textPrimary, fontSize: fs.md, fontWeight: '700' },
      assetName: { color: theme.textSecondary, fontSize: fs.xs, marginTop: 2 },
      assetMeta: { flexDirection: 'row', alignItems: 'center', gap: sp.sm, marginTop: sp.sm },
      metaText: { color: theme.textSecondary, fontSize: fs.xs },
      metaDot: { color: theme.textMuted, fontSize: fs.xs },
      assetValues: { alignItems: 'flex-end', flexShrink: 0 },
      assetTotalValue: { color: theme.textPrimary, fontSize: fs.md, fontWeight: '700' },
      pnlMini: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
      weightSection: { marginTop: sp.md },
      weightLabels: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: sp.xs },
      weightLabel: { color: theme.textMuted, fontSize: fs.xs },
      weightTrack: {
        height: 4,
        backgroundColor: theme.controlBg,
        borderRadius: 4,
        overflow: 'hidden',
      },
      chevronRow: { alignItems: 'flex-end', marginTop: sp.sm },
    } as const;
  }, [theme, sp, fs, pnlPositiveTotal, insets]);

  const getAssetPnlColor = (pnlPositive: boolean) => (pnlPositive ? theme.success : theme.error);
  const getAssetPnlMuted = (pnlPositive: boolean) =>
    pnlPositive ? `${theme.success}B3` : `${theme.error}B3`;

  return (
    <View style={[styles.root, dynamicStyles.root]}>
      <Stack.Screen options={{ headerShown: false }} />
      <LinearGradient
        colors={[`${theme.gradientPrimaryStart}30`, 'transparent']}
        style={[styles.topGradient, dynamicStyles.topGradient]}
      />

      <ScrollView contentContainerStyle={dynamicStyles.scrollContent}>
        <View style={containerStyle}>
          {/* ── Header ── */}
          <View style={dynamicStyles.header}>
            {/* Заголовок + кнопка диаграммы */}
            <View style={styles.headerTop}>
              <View>
                <Text style={dynamicStyles.labelSmall}>Стоимость портфеля</Text>
                <MotiText
                  from={{ opacity: 0, translateX: -12 }}
                  animate={{ opacity: 1, translateX: 0 }}
                  transition={{ type: 'spring', damping: 22, stiffness: 260, mass: 0.8 }}
                  style={dynamicStyles.totalValue}
                >
                  {formatCurrency(totalValue)}
                </MotiText>
                <MotiView
                  from={{ opacity: 0, translateX: -8 }}
                  animate={{ opacity: 1, translateX: 0 }}
                  transition={{
                    type: 'spring',
                    damping: 18,
                    stiffness: 220,
                    mass: 0.8,
                    delay: 150,
                  }}
                  style={[
                    styles.titleUnderline,
                    dynamicStyles.titleUnderline,
                    { backgroundColor: theme.accent },
                  ]}
                />

                <View style={dynamicStyles.pnlRow}>
                  {pnlPositiveTotal ? (
                    <TrendingUp size={iconSizeMd} color={theme.success} />
                  ) : (
                    <TrendingDown size={iconSizeMd} color={theme.error} />
                  )}
                  <Text style={dynamicStyles.pnlAmount}>{formatCurrency(totalPnl)}</Text>
                  <Text style={dynamicStyles.pnlPercent}>({formatPercent(totalPnlPercent)})</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => setShowChart(!showChart)}
                style={[
                  styles.chartBtn,
                  dynamicStyles.chartBtn,
                  showChart && dynamicStyles.chartBtnActive,
                ]}
                activeOpacity={0.7}
              >
                <PieChart
                  size={iconSizePie}
                  color={showChart ? theme.accent : theme.navInactiveIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Быстрая статистика */}
            <View style={dynamicStyles.statsRow}>
              {/* Активов */}
              <View style={dynamicStyles.statCard}>
                <View style={dynamicStyles.statLabelRow}>
                  <Wallet size={iconSizeSm} color={theme.textSecondary} />
                  <Text style={dynamicStyles.statLabel}>Активов</Text>
                </View>
                <Text style={dynamicStyles.statValueWhite}>{portfolio.length}</Text>
              </View>

              {/* Вложено */}
              <View style={dynamicStyles.statCard}>
                <View style={dynamicStyles.statLabelRow}>
                  <BarChart3 size={iconSizeSm} color={theme.textSecondary} />
                  <Text style={dynamicStyles.statLabel}>Вложено</Text>
                </View>
                <Text style={dynamicStyles.statValueBlue}>{formatCurrency(totalCost)}</Text>
              </View>

              {/* P&L% */}
              <View style={dynamicStyles.statCard}>
                <View style={dynamicStyles.statLabelRow}>
                  <TrendingUp size={iconSizeSm} color={theme.textSecondary} />
                  <Text style={dynamicStyles.statLabel}>P&L%</Text>
                </View>
                <Text style={dynamicStyles.statValuePnl}>{formatPercent(totalPnlPercent)}</Text>
              </View>
            </View>

            {/* Диаграмма распределения */}
            {showChart && portfolio.length > 0 && (
              <View style={dynamicStyles.chartCard}>
                <Text style={dynamicStyles.chartTitle}>Распределение активов</Text>

                <View style={dynamicStyles.compositeBar}>
                  {portfolio.map((a, i) => {
                    const pct = totalValue > 0 ? (a.totalValue / totalValue) * 100 : 0;
                    return (
                      <View
                        key={a.ticker}
                        style={[
                          styles.compositeSegment,
                          {
                            width: `${pct}%`,
                            backgroundColor: chartColors[i % chartColors.length],
                          },
                        ]}
                      />
                    );
                  })}
                </View>

                <View style={dynamicStyles.legend}>
                  {portfolio.map((a, i) => {
                    const pct = totalValue > 0 ? (a.totalValue / totalValue) * 100 : 0;
                    return (
                      <View key={a.ticker} style={dynamicStyles.legendItem}>
                        <View
                          style={[
                            dynamicStyles.legendDot,
                            { backgroundColor: chartColors[i % chartColors.length] },
                          ]}
                        />
                        <Text style={dynamicStyles.legendTicker}>{a.ticker}</Text>
                        <Text style={dynamicStyles.legendPct}>{pct.toFixed(0)}%</Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            )}
          </View>

          {/* ── Список активов ── */}
          <View style={dynamicStyles.listContent}>
            {portfolio.length === 0 ? (
              <View style={dynamicStyles.emptyState}>
                <View style={dynamicStyles.emptyIcon}>
                  <BarChart3 size={iconSizeLg} color={theme.textSecondary} />
                </View>
                <Text style={dynamicStyles.emptyTitle}>Портфель пуст</Text>
                <Text style={dynamicStyles.emptySubtitle}>Добавьте сделку на вкладке «Сделки»</Text>
              </View>
            ) : (
              portfolio.map((asset) => {
                const weight = totalValue > 0 ? (asset.totalValue / totalValue) * 100 : 0;
                const pnlPositive = asset.pnl >= 0;
                const assetPnlColor = getAssetPnlColor(pnlPositive);
                const assetPnlMuted = getAssetPnlMuted(pnlPositive);

                return (
                  <TouchableOpacity
                    key={asset.ticker}
                    onPress={() =>
                      router.push({
                        pathname: '/DealHistory' as any,
                        params: { ticker: asset.ticker, name: asset.name },
                      })
                    }
                    style={dynamicStyles.assetCard}
                    activeOpacity={0.75}
                  >
                    <View style={dynamicStyles.assetRow}>
                      <View
                        style={[
                          styles.avatar,
                          {
                            width: avatarSize,
                            height: avatarSize,
                            backgroundColor: pnlPositive
                              ? `${theme.success}26`
                              : `${theme.error}26`,
                          },
                        ]}
                      >
                        <Text
                          style={[styles.avatarText, { color: assetPnlColor, fontSize: fs.sm }]}
                        >
                          {asset.ticker.slice(0, 2)}
                        </Text>
                      </View>

                      <View style={dynamicStyles.assetInfo}>
                        <View style={dynamicStyles.assetTitleRow}>
                          <Text style={dynamicStyles.assetTicker}>{asset.ticker}</Text>
                          <AssetTypeBadge type={asset.assetType} small />
                        </View>
                        <Text style={dynamicStyles.assetName} numberOfLines={1}>
                          {asset.name}
                        </Text>
                        <View style={dynamicStyles.assetMeta}>
                          <Text style={dynamicStyles.metaText}>
                            {formatNumber(asset.quantity, 0)} шт.
                          </Text>
                          <Text style={dynamicStyles.metaDot}>·</Text>
                          <Text style={dynamicStyles.metaText}>
                            avg {formatCurrency(asset.avgPrice)}
                          </Text>
                        </View>
                      </View>

                      <View style={dynamicStyles.assetValues}>
                        <Text style={dynamicStyles.assetTotalValue}>
                          {formatCurrency(asset.totalValue)}
                        </Text>
                        <View style={dynamicStyles.pnlMini}>
                          {pnlPositive ? (
                            <TrendingUp size={iconSizeMini} color={theme.success} />
                          ) : (
                            <TrendingDown size={iconSizeMini} color={theme.error} />
                          )}
                          <Text
                            style={[styles.pnlMiniText, { color: assetPnlColor, fontSize: fs.xs }]}
                          >
                            {formatPercent(asset.pnlPercent)}
                          </Text>
                        </View>
                        <Text
                          style={[styles.pnlMiniAbs, { color: assetPnlMuted, fontSize: fs.xs }]}
                        >
                          {formatCurrency(asset.pnl)}
                        </Text>
                      </View>
                    </View>

                    <View style={dynamicStyles.weightSection}>
                      <View style={dynamicStyles.weightLabels}>
                        <Text style={dynamicStyles.weightLabel}>Доля в портфеле</Text>
                        <Text style={dynamicStyles.weightLabel}>{weight.toFixed(1)}%</Text>
                      </View>
                      <View style={dynamicStyles.weightTrack}>
                        <View
                          style={[
                            styles.weightFill,
                            {
                              width: `${weight}%`,
                              backgroundColor: pnlPositive ? theme.success : theme.error,
                            },
                          ]}
                        />
                      </View>
                    </View>

                    <View style={dynamicStyles.chevronRow}>
                      <ChevronRight size={iconSizeChevron} color={theme.textSecondary} />
                    </View>
                  </TouchableOpacity>
                );
              })
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ==================== СТАТИЧЕСКИЕ СТИЛИ ====================
// Структурные/постоянные свойства; цвета, отступы и размеры шрифтов
// живут в dynamicStyles и масштабируются через систему адаптивности.
const styles = StyleSheet.create({
  root: { flex: 1 },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  chartBtn: { borderRadius: 16, borderWidth: 1 },
  titleUnderline: {
    alignSelf: 'flex-start',
  },
  compositeSegment: { height: '100%' },
  avatar: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarText: { fontWeight: '700' },
  pnlMiniText: { fontWeight: '600' },
  pnlMiniAbs: { marginTop: 2 },
  weightFill: { height: '100%', borderRadius: 4 },
});
