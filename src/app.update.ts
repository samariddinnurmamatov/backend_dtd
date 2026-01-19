import { AppService } from './app.service';
import { InjectBot, On, Start, Update } from 'nestjs-telegraf';
import { Context, Telegraf } from 'telegraf';
import { Controller } from '@nestjs/common';

@Controller()
@Update() // Add parentheses to explicitly define the decorator type
export class AppUpdate {
  constructor(
    @InjectBot() private readonly bot: Telegraf<Context>,
    private readonly appService: AppService,
  ) {}

  @Start()
  async startCommand(ctx: Context) {
    try {
      await ctx.replyWithHTML(
        'Assalomu aleykum botimizga xush kelibsiz ID yoki Trek Raqam raqamingizni kiriting!',
      );
    } catch (error) {
      await ctx.replyWithHTML(
        "Botimizda nosozlik mavjud birozdan so'ng harakat qilib ko'ring",
      );
    }
  }

  @On('text')
  async handleUpdates(ctx: Context) {
    if ('text' in ctx.message) {
      const userId = parseInt(ctx.message.text || '');

      if (!isNaN(userId)) {
        if (userId === 2) {
          await ctx.replyWithHTML("Sizning mahsulotingiz Yo'lda.");
        } else {
          // Respond with a message for other IDs
          await ctx.replyWithHTML(
            "Uzr, sizning mahsulotingiz topilmadi. Iltimos, qaytadan urinib ko'ring.",
          );
        }
      }
    }
  }
}
