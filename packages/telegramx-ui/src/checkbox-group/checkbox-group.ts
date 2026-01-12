import { CheckboxGroupConfig, UIButtonRow } from './checkbox-group.types';

export class CheckboxGroup<T = string> {
  readonly id: string;
  private options: { id: T; label: string }[];
  private getValue: CheckboxGroupConfig<T>['getValue'];
  private setValue: CheckboxGroupConfig<T>['setValue'];
  private doneButton?: CheckboxGroupConfig<T>['doneButton'];
  private successMessage?: CheckboxGroupConfig<T>['successMessage'];

  constructor(config: CheckboxGroupConfig<T>) {
    this.id = config.id;
    this.options = config.options;
    this.getValue = config.getValue;
    this.setValue = config.setValue;
    this.doneButton = config.doneButton;
    this.successMessage = config.successMessage;
  }

  getSuccessMessage(): string {
    if (typeof this.successMessage === 'function') {
      return this.successMessage();
    }
    return this.successMessage ?? '';
  }

  // Собираем ряды кнопок
  async build(): Promise<UIButtonRow[]> {
    const selectedValues = await this.getValue();

    const rows: UIButtonRow[] = this.options.map((option) => [
      {
        text: `${selectedValues.includes(option.id) ? '▣' : '▢'} ${option.label}`,
        action: `toggle:${option.id}`,
      },
    ]);

    if (this.doneButton) {
      rows.push([
        {
          text: this.doneButton.text,
          action: this.doneButton.callback,
        },
      ]);
    }

    return rows;
  }

  // Обработка клика
  async handle(action: string, value: T) {
    if (action !== 'toggle') {
      return { changed: false };
    }

    // Устанавливаем новое значение
    await this.setValue(value);

    return {
      changed: true,
      successMessage: this.getSuccessMessage(),
    };
  }
}
