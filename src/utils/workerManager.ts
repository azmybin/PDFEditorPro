// src/utils/workerManager.ts

export class WorkerManager {
  private static instance: WorkerManager;
  private worker: Worker | null = null;
  private messageHandlers: Map<number, (data: any) => void> = new Map();
  private messageId: number = 0;

  private constructor() {
    if (typeof Worker !== 'undefined') {
      this.worker = new Worker(new URL('../workers/pdfWorker.ts', import.meta.url));
      this.worker.onmessage = (e) => {
        const { id, ...data } = e.data;
        const handler = this.messageHandlers.get(id);
        if (handler) {
          handler(data);
          this.messageHandlers.delete(id);
        }
      };
    }
  }

  public static getInstance(): WorkerManager {
    if (!WorkerManager.instance) {
      WorkerManager.instance = new WorkerManager();
    }
    return WorkerManager.instance;
  }

  public postMessage(type: string, data: any): Promise<any> {
    if (!this.worker) {
      return Promise.reject(new Error('Web Worker not supported'));
    }

    return new Promise((resolve, reject) => {
      const id = ++this.messageId;
      this.messageHandlers.set(id, (response) => {
        if (response.type === 'ERROR') {
          reject(new Error(response.error));
        } else {
          resolve(response);
        }
      });

      this.worker!.postMessage({ id, type, data });
    });
  }

  public terminate() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }
}