import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RateLimitGuard } from '../common/guards/rate-limit.guard.js';
import { AiService } from './ai.service.js';
import { AiDraftDto } from './dto/ai-draft.dto.js';

@UseGuards(JwtAuthGuard, RateLimitGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('product-draft')
  @HttpCode(HttpStatus.OK)
  productDraft(@Body() dto: AiDraftDto) {
    return this.aiService.draftProduct(dto.text);
  }
}
