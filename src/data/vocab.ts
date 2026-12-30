export type Term = { hanzi: string; pinyin: string; es: string; use?: string };

export const heroTerm: Term = { hanzi: "确认信息", pinyin: "quèrèn xìnxī", es: "Confirmar la información" };

export const sampleTerms: Term[] = [
  { hanzi: "报告故障", pinyin: "bàogào gùzhàng", es: "Reportar una falla" },
  { hanzi: "能帮我吗？", pinyin: "néng bāng wǒ ma?", es: "¿Puedes ayudarme?" },
  { hanzi: "质量控制", pinyin: "zhìliàng kòngzhì", es: "Control de calidad" },
];

export const topics = [
  { name: "Mantenimiento", hanzi: "维修", pinyin: "wéixiū" },
  { name: "Producción y calidad", hanzi: "生产与质量", pinyin: "shēngchǎn yǔ zhìliàng" },
  { name: "Línea y taller", hanzi: "流水线与车间", pinyin: "liúshuǐxiàn yǔ chējiān" },
  { name: "Inventario y logística", hanzi: "库存与物流", pinyin: "kùcún yǔ wùliú" },
];
