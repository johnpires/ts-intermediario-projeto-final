/** Tenta executar fn até maxTentativas vezes com delay exponencial */
export async function comRetry<T>(
  fn: () => Promise<T>,
  maxTentativas = 3,
  delayBaseMs = 1000
): Promise<T> {
  let ultimoErro!: Error;
  for (let i = 0; i < maxTentativas; i++) {
    try {
      return await fn();
    } catch (e: any) {
      ultimoErro = e;
      await esperar(delayBaseMs * 2 ** i);
    }
  }
  throw ultimoErro;
}

/** Debounce: adia execução até que pare de ser chamada por ms milissegundos */
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/** Throttle: limita execução a uma vez a cada ms milissegundos */
export function throttle<T extends (...args: any[]) => any>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let ultimaExecucao = 0;
  return (...args) => {
    const agora = Date.now();
    if (agora - ultimaExecucao >= ms) {
      ultimaExecucao = agora;
      fn(...args);
    }
  };
}

/** Aguarda um determinado tempo */
const esperar = (ms: number) => new Promise(r => setTimeout(r, ms));

/** Executa múltiplas promises em paralelo com limite de concorrência */
export async function executarComLimite<T>(
  tarefas: (() => Promise<T>)[],
  limite: number
): Promise<T[]> {
  const resultados: T[] = [];
  let indice = 0;

  async function executarProxima(): Promise<void> {
    while (indice < tarefas.length) {
      const i = indice++;
      const resultado = await tarefas[i]();
      resultados[i] = resultado;
    }
  }

  const promessas = Array(Math.min(limite, tarefas.length))
    .fill(null)
    .map(() => executarProxima());

  await Promise.all(promessas);
  return resultados;
}
