export type RadioOption<T = string> = {
  id: T;
  label: string;
};

export type RadioGroupConfig<T = string> = {
  id: string;
  options: RadioOption[];

  getValue: () => Promise<T> | T;
  setValue: (value: T) => Promise<void> | void;

  doneButton?: {
    text: string;
    callback: string;
  };

  successMessage?: string | (() => string);
};

export interface UIButton {
  text: string;
  action: string;
}

export type UIButtonRow = UIButton[];
