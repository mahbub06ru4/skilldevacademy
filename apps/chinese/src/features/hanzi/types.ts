export interface HanziChar {
  char: string; pinyin: string; strokeCount: number; en: string; bn: string;
  components: [string, 'meaning' | 'sound' | 'part', string][];
  tier: string; verification: string; sourceId: string;
}
export interface StrokeTypeRef { zh: string; pinyin: string; en: string; bn: string; char: string; stroke: number }
export interface OrderRule { en: string; bn: string; char: string }
export interface HanziData { characters: HanziChar[]; strokeTypes: StrokeTypeRef[]; orderRules: OrderRule[] }
/** Make Me a Hanzi / hanzi-writer-data format: 1024 box, y-up with baseline at y=900. */
export interface StrokeData { strokes: string[]; medians: [number, number][][]; radStrokes?: number[] }
export type Pt = [number, number];
