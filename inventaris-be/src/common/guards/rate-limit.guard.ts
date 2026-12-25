import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import type { Request } from 'express';

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

/**
 * Pengganti ThrottlerGuard (paket @nestjs/throttler masih CommonJS dan gagal
 * di-require di runtime ESM Vercel). Batasnya sama: 10 request per menit per IP.
 */
@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly hits = new Map<
    string,
    { count: number; resetAt: number }
  >();

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    const forwarded = req.headers['x-forwarded-for'];
    const ip =
      (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '') ||
      req.ip ||
      'unknown';
    const now = Date.now();
    const entry = this.hits.get(ip);
    if (!entry || now >= entry.resetAt) {
      this.hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
      return true;
    }
    entry.count += 1;
    if (entry.count > MAX_REQUESTS) {
      throw new HttpException(
        'Terlalu banyak permintaan, coba lagi sebentar lagi',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    return true;
  }
}
