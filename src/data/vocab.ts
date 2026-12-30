export type Term = { hanzi: string; pinyin: string; es: string; use?: string };

export const heroTerm: Term = { hanzi: "确认信息", pinyin: "quèrèn xìnxī", es: "Confirmar la información" };

export const sampleTerms: Term[] = [
  { hanzi: "报告故障", pinyin: "bàogào gùzhàng", es: "Reportar una falla" },
  { hanzi: "能帮我吗？", pinyin: "néng bāng wǒ ma?", es: "¿Puedes ayudarme?" },
  { hanzi: "质量控制", pinyin: "zhìliàng kòngzhì", es: "Control de calidad" },
];

export const topics = [
  { name: "Mantenimiento", pinyin: "wéixiū" },
  { name: "Producción y calidad", pinyin: "shēngchǎn yǔ zhìliàng" },
  { name: "Línea y taller", pinyin: "liúshuǐxiàn yǔ chējiān" },
  { name: "Inventario y logística", pinyin: "kùcún yǔ wùliú" },
];
