import { Context, Markup } from 'telegraf';
import { UI_ACTION_PREFIX } from '@telegramx/ui';
import { CheckboxGroup, UIButtonRow } from '../core';

export class CheckboxGroupAdapter<T = string> {
  constructor(private readonly component: CheckboxGroup<T>) {}

  private toMarkup(rows: UIButtonRow[]) {
    return Markup.inlineKeyboard(
      rows.map((row) =>
        row.map((btn) => ({
          text: btn.text,
          // @ts-expect-error TODO: dfksjflksjfkldls
          callback_data: `${UI_ACTION_PREFIX}:${this.component.id}:${btn.action}:${btn.value}`,
        })),
      ),
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async render(ctx: Context) {
    const rows: UIButtonRow[] = await this.component.build();

    return this.toMarkup(rows);
  }

  // Обработка callback_query
  async handleCallback(ctx: Context, action: string, value: T) {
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
