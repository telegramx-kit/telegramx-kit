import type { CallbackQuery } from 'telegraf/typings/core/types/typegram';

export const isInlineCallbackQuery = (
  query: CallbackQuery,
): query is Extract<CallbackQuery, { data: string }> => {
  return (query as any).data !== undefined;
};
