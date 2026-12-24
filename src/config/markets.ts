export interface MarketCategory {
  id: 'forex' | 'indian-equities' | 'crypto';
  title: string;
  subtitle: string;
  summary: string;
  focusAreas: string[];
  studyNote: string;
}

export interface StudyStage {
  index: string;
  id: string;
  label: string;
  detail: string;
}

export interface MarketJournalEntry {
  id: string;
  date: string;
  market: 'Forex' | 'Indian Equities' | 'Crypto';
  instrument: string;
  setup: string;
  thesis: string;
  riskReward: string;
  outcome: 'Win' | 'Loss' | 'Breakeven' | 'Observed';
  lesson: string;
}

export const marketCategories: MarketCategory[] = [
  {
    id: 'forex',
    title: 'Forex',
    subtitle: 'Currency markets & XAUUSD research',
    summary:
      'Focused on liquidity sweeps, session momentum, and structured intraday execution across major pairs and gold (XAUUSD).',
    focusAreas: [
      'Currency market analysis',
      'Price action',
      'Market structure',
      'Liquidity',
      'Momentum',
      'Volatility',
      'Risk management',
      'Trading psychology',
      'XAUUSD research and scalping strategies'
    ],
    studyNote:
      'Research centers on how session transitions, resting liquidity pools, and volatility expansion shape asymmetric intraday setups.'
  },
  {
    id: 'indian-equities',
    title: 'Indian Stock Market',
    subtitle: 'Equity research & capital compounding',
    summary:
      'Combining structural price analysis with company fundamentals, sector context, and disciplined long-term investment learning.',
    focusAreas: [
      'Indian equity markets',
      'Company and market research',
      'Price action and technical analysis',
      'Market trends',
      'Risk and capital management',
      'Long-term investment learning'
    ],
    studyNote:
      'Approaches domestic equities both through technical trend structure and fundamental curiosity around business durability and growth.'
  },
  {
    id: 'crypto',
    title: 'Cryptocurrency',
    subtitle: 'Digital assets & market structure',
    summary:
      'Observing high-volatility digital asset regimes, liquidity behavior, and the evolving intersection of blockchain and financial technology.',
    focusAreas: [
      'Cryptocurrency markets',
      'Digital assets',
      'Market structure',
      'Volatility analysis',
      'Liquidity and price behaviour',
      'Blockchain and financial technology'
    ],
    studyNote:
      'Treats 24/7 digital markets as an ongoing case study in order-flow reflexivity, regime shifts, and risk sizing.'
  }
];

export const tradingPhilosophy: { index: string; principle: string; note: string }[] = [
  {
    index: '01',
    principle: 'Risk management before returns',
    note: 'Every idea begins by defining where the thesis is invalidated and capping downside before considering upside.'
  },
  {
    index: '02',
    principle: 'Process over prediction',
    note: 'Consistent research and repeatable execution matter far more than trying to forecast every single swing.'
  },
  {
    index: '03',
    principle: 'Probability over emotion',
    note: 'Individual outcomes fluctuate; disciplined adherence to positive-expectancy criteria governs long-term results.'
  },
  {
    index: '04',
    principle: 'Discipline over impulsive decisions',
    note: 'Waiting for aligned structure and liquidity prevents overtrading during low-clarity conditions.'
  },
  {
    index: '05',
    principle: 'Capital preservation',
    note: 'Protecting drawdown depth keeps the ability to participate when higher-conviction setups emerge.'
  },
  {
    index: '06',
    principle: 'Continuous research and improvement',
    note: 'Structured post-session reviews turn both winners and mistakes into clearer future decisions.'
  }
];

export const marketStudyFlow: StudyStage[] = [
  {
    index: '01',
    id: 'structure',
    label: 'Market Structure',
    detail: 'Map higher-timeframe directional bias, swing breaks, and regime shifts before zooming into execution intervals.'
  },
  {
    index: '02',
    id: 'liquidity',
    label: 'Liquidity',
    detail: 'Locate obvious highs, lows, and resting order clusters where price frequently reacts or sweeps before moving.'
  },
  {
    index: '03',
    id: 'price-action',
    label: 'Price Action',
    detail: 'Read candle displacement, rejection wicks, and clean structural confirmation without indicator clutter.'
  },
  {
    index: '04',
    id: 'volatility',
    label: 'Volatility',
    detail: 'Account for session timing, range expansion, and macro catalysts so stops and targets reflect real movement.'
  },
  {
    index: '05',
    id: 'risk',
    label: 'Risk Management',
    detail: 'Size positions from strict invalidation levels and predefined risk-to-reward thresholds before entry.'
  },
  {
    index: '06',
    id: 'execution',
    label: 'Execution',
    detail: 'Execute calmly, log thesis and outcome in a structured journal, and review lessons objectively.'
  }
];
