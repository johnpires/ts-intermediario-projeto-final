/** Filtra propriedades de um objeto com base em um predicado */
export function filtrarPropriedades<T extends Record<string, any>>(
  obj: T,
  predicado: (chave: string, valor: any) => boolean
): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([k, v]) => predicado(k, v))
  ) as Partial<T>;
}

/** Mapeia valores de um objeto, mantendo as chaves */
export function mapearPropriedades<T extends Record<string, any>, V>(
  obj: T,
  transformador: (valor: any, chave: string) => V
): Record<keyof T, V> {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, transformador(v, k)])
  ) as Record<keyof T, V>;
}

/** Verifica se todas as propriedades são válidas */
export function todasValidas<T extends Record<string, any>>(
  obj: T,
  predicado: (valor: any) => boolean
): boolean {
  return Object.values(obj).every(predicado);
}

/** Mescla dois objetos com preferência ao segundo */
export function mesclar<T extends Record<string, any>>(
  obj1: T,
  obj2: Partial<T>
): T {
  return { ...obj1, ...obj2 };
}

/** Seleciona apenas as chaves especificadas */
export function selecionarChaves<T extends Record<string, any>, K extends keyof T>(
  obj: T,
  chaves: K[]
): Pick<T, K> {
  return chaves.reduce((acc, chave) => {
    acc[chave] = obj[chave];
    return acc;
  }, {} as Pick<T, K>);
}
