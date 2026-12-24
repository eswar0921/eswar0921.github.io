export type MarketJournalCategory =
  | 'Forex'
  | 'Indian Equities'
  | 'Cryptocurrency'
  | 'Quantitative Finance'
  | 'Trading Psychology';

export interface MarketJournalEntry {
  id: string;
  title: string;
  category: MarketJournalCategory;
  dateLabel: string;
  summary: string;
  thesis: string;
  keyObservations: string[];
  riskNotes: string;
  status: 'Study Note' | 'Framework' | 'Editable Slot';
}

// Public market research notes — strictly educational and analytical.
// Never financial advice, never live signals, never fabricated profit/loss figures.
export const marketJournalEntries: MarketJournalEntry[] = [
  {
    id: 'xauusd-session-liquidity',
    title: 'Reading London–New York Overlap Structure in XAUUSD',
    category: 'Forex',
    dateLabel: 'Study Framework',
    summary:
      'Notes on how macroeconomic releases, dollar index context, and session transitions interact around gold liquidity pockets.',
    thesis:
      'Observing higher-timeframe structure and macro catalysts before intraday volatility expands reduces reactive decision-making.',
    keyObservations: [
      'Separate scheduled news windows (CPI, rates, payrolls) from clean technical session ranges.',
      'Mark prior-day high/low and Asian range boundaries objectively before forming any directional hypothesis.',
      'Log invalidation levels first rather than anchoring emotionally to a directional bias.'
    ],
    riskNotes:
      'Gold exhibits abrupt spread widening during major macro prints. Educational study note only — not a trade recommendation.',
    status: 'Framework'
  },
  {
    id: 'indian-equities-breadth',
    title: 'Separating Index Momentum from Broad Sectoral Participation',
    category: 'Indian Equities',
    dateLabel: 'Study Framework',
    summary:
      'A repeatable checklist for reviewing Nifty / sectoral index rotation, earnings calendars, and liquidity conditions before researching individual companies.',
    thesis:
      'Headline index strength can mask narrow leadership; cross-checking sector breadth and fundamental catalysts builds clearer context.',
    keyObservations: [
      'Review relative strength across banking, IT, industrial, and defensive baskets alongside headline index levels.',
      'Pair chart structure with revenue growth, balance-sheet quality, and domestic macro policy context.',
      'Track scheduled quarterly earnings and RBI commentary windows to avoid unexamined event risk.'
    ],
    riskNotes:
      'Personal equity research checklist only — no stock tips, target prices, or advisory claims.',
    status: 'Framework'
  },
  {
    id: 'crypto-volatility-regimes',
    title: 'Respecting Leverage & Regime Shifts in Spot Crypto Structure',
    category: 'Cryptocurrency',
    dateLabel: 'Study Note',
    summary:
      'Observations on 24/7 market cycles, funding-rate awareness, and why strict position sizing matters more during thin weekend liquidity.',
    thesis:
      'Continuous crypto trading magnifies behavioral fatigue and sudden liquidity sweeps; defining hard regime boundaries protects capital and clarity.',
    keyObservations: [
      'Distinguish trending expansion phases from compressed range-bound chop before testing breakout hypotheses.',
      'Observe spot volume confirmation relative to perpetual derivatives crowding where data is publicly available.',
      'Keep exposure assumptions conservative during low-liquidity holiday and weekend sessions.'
    ],
    riskNotes:
      'Cryptocurrency assets carry extreme volatility. Personal research notes only — never investment advice.',
    status: 'Study Note'
  },
  {
    id: 'quant-backtest-hygiene',
    title: 'Five Questions to Audit Before Trusting Any Backtest',
    category: 'Quantitative Finance',
    dateLabel: 'Research Checklist',
    summary:
      'Practical sanity checks for avoiding overfitting, hidden slippage assumptions, and survivorship bias in systematic experiments.',
    thesis:
      'A simple strategy tested honestly against realistic friction is far more informative than an overfitted curve with hidden leakage.',
    keyObservations: [
      'Are all timestamps strictly UTC-aligned with zero accidental access to future bar close values?',
      'Do spreads, commissions, and partial-fill assumptions reflect the actual asset regime?',
      'Does behavior survive slight parameter perturbations across out-of-sample windows?'
    ],
    riskNotes:
      'Theoretical validation does not guarantee live market outcomes. Informed by QuantPulse research architecture.',
    status: 'Framework'
  },
  {
    id: 'psychology-decision-fatigue',
    title: 'Post-Session Review Without Outcome Bias',
    category: 'Trading Psychology',
    dateLabel: 'Study Note',
    summary:
      'Structuring review notes around process adherence rather than evaluating a single session solely on short-term outcomes.',
    thesis:
      'Good execution can yield a loss and sloppy rules can briefly survive luck; separating process quality from random variance accelerates learning.',
    keyObservations: [
      'Record the exact context and written thesis *before* reviewing what price did afterward.',
      'Note emotional drift cues: urgency to recover, boredom during chop, or overconfidence after consecutive wins.',
      'Focus weekly reviews on one repeatable behavioral adjustment instead of rewriting the whole framework.'
    ],
    riskNotes:
      'Personal discipline reflection only. Private study journal notes stay strictly inside your local browser.',
    status: 'Study Note'
  }
];

export const marketJournalCategories: Array<'All' | MarketJournalCategory> = [
  'All',
  'Forex',
  'Indian Equities',
  'Cryptocurrency',
  'Quantitative Finance',
  'Trading Psychology'
];
