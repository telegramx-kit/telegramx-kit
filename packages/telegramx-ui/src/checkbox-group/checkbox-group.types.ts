export interface CheckboxOption<T = string> {
  id: T;
  label: string;
}

export interface CheckboxGroupConfig<T = string> {
  id: string;
  options: CheckboxOption<T>[];
  getValue: () => Promise<T[]> | T[];
  setValue: (value: T) => Promise<void> | void;
  doneButton?: { text: string; callback: string };
  successMessage?: string | (() => string);
}

export interface UIButton {
  text: string;
  action: string;
}

export type UIButtonRow = UIButton[];
