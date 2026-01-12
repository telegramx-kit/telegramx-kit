import { Context, Markup } from 'telegraf';
import { UI_ACTION_PREFIX } from '../core/constants';
import { RadioGroup, UIButtonRow } from '../core';

export class RadioGroupAdapter {
  constructor(private readonly component: RadioGroup) {}

  private toMarkup(rows: UIButtonRow[]) {
    return Markup.inlineKeyboard(
      rows.map((row) =>
        row.map((btn) => ({
          text: btn.text,
          callback_data: `${UI_ACTION_PREFIX}:${this.component.id}:${btn.action}`,
        })),
      ),
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async render(ctx: Context) {
    const rows = await this.component.build();

    return this.toMarkup(rows);
  }

  async handleCallback(ctx: Context, action: string, value: string) {
    const result = await this.component.handle(action, value);

    if (!result.changed) {
      await ctx.answerCbQuery();

      return;
    }

    await ctx.answerCbQuery(result.successMessage, { show_alert: false });

    const keyboard = await this.render(ctx);

    await ctx.editMessageReplyMarkup(keyboard.reply_markup);
  }
}
