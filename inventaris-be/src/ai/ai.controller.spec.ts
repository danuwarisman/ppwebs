import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { AiController } from './ai.controller.js';
import { AiService } from './ai.service.js';

describe('AiController', () => {
  let controller: AiController;
  let aiService: { draftProduct: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    aiService = { draftProduct: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AiController],
      providers: [{ provide: AiService, useValue: aiService }],
    }).compile();

    controller = module.get<AiController>(AiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('meneruskan teks dari body ke AiService', async () => {
    aiService.draftProduct.mockResolvedValue({ name: 'Kopi' });

    await expect(controller.productDraft({ text: 'kopi 5000' })).resolves.toEqual(
      { name: 'Kopi' },
    );
    expect(aiService.draftProduct).toHaveBeenCalledWith('kopi 5000');
  });
});
