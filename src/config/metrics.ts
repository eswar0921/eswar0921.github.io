export interface EngineeringMetricComparison {
  previous: string;
  optimized: string;
  current: string;
}

export interface EngineeringMetric {
  id: string;
  name: string;
  value: string;
  unit: string;
  measuredDate: string;
  method: string;
  projectSlug: string;
  projectName: string;
  environment: string;
  evidenceUrl?: string;
  comparison?: EngineeringMetricComparison;
}

// Intentionally empty by default: never fabricate benchmarks, latency numbers, or growth charts.
// A metric is only displayed when value, unit, measuredDate, method, and environment are documented.
export const verifiedMetricsSeed: EngineeringMetric[] = [];

export function isValidEngineeringMetric(metric: EngineeringMetric): boolean {
  return (
    metric.name.trim().length > 0 &&
    metric.value.trim().length > 0 &&
    metric.unit.trim().length > 0 &&
    metric.measuredDate.trim().length > 0 &&
    metric.method.trim().length > 0 &&
    metric.environment.trim().length > 0 &&
    metric.projectName.trim().length > 0
  );
}

export function getValidMetrics(list: EngineeringMetric[]): EngineeringMetric[] {
  return list.filter(isValidEngineeringMetric);
}
