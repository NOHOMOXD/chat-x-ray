import { formatAge, formatNumber, formatViewerRangeCompact } from '../shared/ui-utils.ts';
import { getLocale, t } from '../../i18n/i18n.ts';

interface StatusModel {
  range?: unknown;
  massCommand?: boolean | undefined;
  chatAlert?: boolean | undefined;
  churn?: { lastOutflow?: unknown; lastAnomaly?: unknown; totalSurges?: number } | null | undefined;
  engagement?: { alert?: boolean; measurable?: boolean } | null | undefined;
}
interface StatusStats { waveAlert?: boolean; chatConnected?: boolean }
interface CounterModel {
  churn?: { lastOutflow?: unknown; totalSurges?: number } | null | undefined;
  range?: { low: number; high: number } | null | undefined;
  loading?: unknown;
  official?: number | undefined;
  recentAge?: number | null;
  observedChatters?: number | undefined;
  waveCount?: number | undefined;
}

export function insufficientViewerData(model: CounterModel) {
  const loading = model.loading as { checks?: Array<{ key?: string; done?: boolean }> } | null | undefined;
  return !model.range && model.official != null && Boolean(loading?.checks?.find(check => check.key === 'duration')?.done);
}

export function buildCounterParts(model: CounterModel) {
  const locale = getLocale();
  if (model.observedChatters === 0) return { text: '' };
  if (model.range) {
    const range = formatViewerRangeCompact(model.range, locale, model.official);
    return { text: model.recentAge != null
      ? ' · ' + t('viewer.recent', { range, age: formatAge(model.recentAge) }) : ' (≈' + range + ')' };
  }
  if (insufficientViewerData(model)) return { text: ' (' + formatNumber(model.official, locale) + ')' };
  return { text: ' (' + t('viewer.collecting') + '…)' };
}

export function viewerStatus(model: StatusModel, stats: StatusStats, now: number, alertDuration: number) {
  if (stats.chatConnected === false) return 'disconnected';
  const candidate = model.churn?.lastOutflow;
  const drop = typeof candidate === 'object' && candidate !== null ? candidate : null;
  if ((drop && 'status' in drop && drop.status === 'observing') || (drop && 'closedAt' in drop && typeof drop.closedAt === 'number' && Number.isFinite(drop.closedAt) &&
      now - drop.closedAt < alertDuration)) return 'outflow';
  const anomaly = model.churn?.lastAnomaly;
  if (typeof anomaly === 'object' && anomaly !== null && 'ts' in anomaly && 'kind' in anomaly &&
      typeof anomaly.ts === 'number' && typeof anomaly.kind === 'string' && now - anomaly.ts < alertDuration) return anomaly.kind;
  if (stats.waveAlert) return 'wave';
  if (model.engagement?.alert) return 'lowEr';
  if (model.chatAlert) return 'suspicious';
  if (model.massCommand) return 'massCommand';
  return model.engagement?.measurable && model.range ? 'ok' : 'waiting';
}

