/** Agrupa um array por uma chave derivada de cada item */
export function agruparPor<T, K extends string | number>(
  lista: T[],
  getChave: (item: T) => K
): Record<K, T[]> {
  return lista.reduce((acc, item) => {
    const chave = getChave(item);
    if (!acc[chave]) acc[chave] = [];
    acc[chave].push(item);
    return acc;
  }, {} as Record<K, T[]>);
}

/** Remove duplicatas com base em uma chave */
export function unicoPor<T, K>(
  lista: T[],
  getChave: (item: T) => K
): T[] {
  const visto = new Set<K>();
  return lista.filter(item => {
    const chave = getChave(item);
    if (visto.has(chave)) return false;
    visto.add(chave);
    return true;
  });
}

/** Divide um array em chunks de tamanho n */
export function dividirEm<T>(lista: T[], tamanho: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < lista.length; i += tamanho) {
    chunks.push(lista.slice(i, i + tamanho));
  }
  return chunks;
}

/** Achata array de arrays em um nível */
export function achatar<T>(lista: T[][]): T[] {
  return lista.reduce((acc, sub) => acc.concat(sub), []);
}

/** Intersecção de dois arrays */
export function interseccao<T>(a: T[], b: T[], getChave?: (item: T) => unknown): T[] {
  const setB = new Set(b.map(getChave ?? (i => i)));
  return a.filter(item => setB.has(getChave ? getChave(item) : item));
}
