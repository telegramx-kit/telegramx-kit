import {
  RadioGroupConfig,
  RadioOption,
  UIButtonRow,
} from './radio-group.types';

export class RadioGroup {
  readonly id: string;
  private options: RadioOption[];
  private getValue: RadioGroupConfig['getValue'];
  private setValue: RadioGroupConfig['setValue'];
  private doneButton?: RadioGroupConfig['doneButton'];
  private successMessage?: RadioGroupConfig['successMessage'];

  constructor(config: RadioGroupConfig) {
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

  async build(): Promise<UIButtonRow[]> {
    const selected = await this.getValue();

    const rows: UIButtonRow[] = this.options.map((option) => [
      {
        text: `${option.id === selected ? '●' : '○'} ${option.label}`,
        action: `select:${option.id}`,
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

  async handle(action: string, value: string) {
    if (action !== 'select') {
      return { changed: false };
    }

    const oldValue = await this.getValue();

    if (oldValue === value) {
      return { changed: false };
    }

    await this.setValue(value);

    return {
      changed: true,
      successMessage: this.getSuccessMessage(),
    };
  }
}
