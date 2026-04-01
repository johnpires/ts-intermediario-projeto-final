type Listener<T> = (dados: T) => void;

export class EventEmitter<Eventos extends Record<string, any>> {
  private listeners = new Map<keyof Eventos, Set<Listener<any>>>();

  on<K extends keyof Eventos>(evento: K, listener: Listener<Eventos[K]>): () => void {
    if (!this.listeners.has(evento)) {
      this.listeners.set(evento, new Set());
    }
    this.listeners.get(evento)!.add(listener);
    // Retorna função de cleanup
    return () => this.off(evento, listener);
  }

  off<K extends keyof Eventos>(evento: K, listener: Listener<Eventos[K]>): void {
    this.listeners.get(evento)?.delete(listener);
  }

  emit<K extends keyof Eventos>(evento: K, dados: Eventos[K]): void {
    this.listeners.get(evento)?.forEach(l => l(dados));
  }

  once<K extends keyof Eventos>(evento: K, listener: Listener<Eventos[K]>): void {
    const wrapper = (dados: Eventos[K]) => {
      listener(dados);
      this.off(evento, wrapper);
    };
    this.on(evento, wrapper);
  }

  removeAllListeners<K extends keyof Eventos>(evento?: K): void {
    if (evento) {
      this.listeners.delete(evento);
    } else {
      this.listeners.clear();
    }
  }

  listenerCount<K extends keyof Eventos>(evento: K): number {
    return this.listeners.get(evento)?.size ?? 0;
  }
}

// Exemplo de uso totalmente type-safe:
export interface EventosApp {
  "usuario:criado": { id: number; nome: string };
  "pedido:concluido": { pedidoId: string; total: number };
  "erro": { mensagem: string; codigo: number };
}

const emitter = new EventEmitter<EventosApp>();

emitter.on("usuario:criado", ({ id, nome }) => {
  console.log(`Usuário ${id} criado: ${nome}`);
});

emitter.emit("usuario:criado", { id: 1, nome: "Ana" }); // ✅
