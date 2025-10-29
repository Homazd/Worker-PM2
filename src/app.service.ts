import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  blocking(cpuTimeMs: number) {
    const startTime = Date.now();
    while (Date.now() - startTime < cpuTimeMs) {

    }
  }
}
