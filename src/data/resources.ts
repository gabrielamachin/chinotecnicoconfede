export type Resource = { title: string; description: string; file: string };

// Si la lista queda vacía, la sección "Recursos gratis" no se muestra.
export const resources: Resource[] = [
  {
    title: "Glosario Comex HSK 1",
    description: "28 términos de importación con pinyin, 8 mini-guiones para WeChat y un checklist previo al giro.",
    file: "/recursos/Glosario_Comex_HSK1_Chino_Tecnico_con_Fede.pdf",
  },
];
