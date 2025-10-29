import { Injectable } from '@nestjs/common';
import { Worker, workerData } from 'worker_threads';
import { WorkerThreadFilePath } from './worker/config';

@Injectable()
export class AppService {
  blocking(cpuTimeMs: number) {
    const startTime = Date.now();
    while (Date.now() - startTime < cpuTimeMs) {

    }
  }
  async worker(cpuTimeMs: number) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(WorkerThreadFilePath, { //create new worker
        workerData: {
          cpuTimeMs,
        },
      });
      worker.on('message', (message) => {
        console.log('Main thread got message:', message);
        resolve(message);
      });
      worker.on('error', (err) => {
        console.error('Worker threw an error', err)
        reject(err)
      })
      worker.on('exit', (code) => {
        console.log('Worker did exit with code:', code)
      })
    });
  }
}
