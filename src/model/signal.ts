export class Signal {
  type: string;
  pair: string;
  side: string;
  entry: string;
  stoploss: string;
  takeprofits: number[] | string[];
  confidence: number | string;
  originalMessage: string;
}

export class ClassificationResult {
  type: string;
  pair: string;
  side: string;
  entry: string;
  stoploss: string;
  takeprofits: number[] | string[];
  confidence: number | string;
}