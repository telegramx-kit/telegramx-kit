import { Injectable } from '@nestjs/common';
import { Context } from 'telegraf';
import { UI_ACTION_PREFIX } from '../core/constants';
import { isInlineCallbackQuery } from '../ui-manager.types';

@Injectable()
export class UIManagerService {
  private adapters = new Map<string, any>();

  register(adapter: any) {
    this.adapters.set(adapter.component.id, adapter);
  }

  getComponent(id: string) {
    return this.adapters.get(id);
  }

  async handleCallback(ctx: Context) {
    // Check if this was an inline button
    if (!isInlineCallbackQuery(ctx.callbackQuery)) {
      return;
    }

    const data = ctx.callbackQuery?.data;
    if (!data || !data.startsWith(`${UI_ACTION_PREFIX}:`)) {
      return;
    }
    const [, componentId, action, value] = data.split(':');
    const component = this.getComponent(componentId);

    if (!component) {
      return;
    }

    await component.handleCallback(ctx, action, value);
  }
}
