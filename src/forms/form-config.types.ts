export interface FormOption {
  label: string;
  value: string;
}

export interface FieldValidation {
  pattern?: string;
  minLength?: number;
  maxLength?: number;
  message: string;
}

export interface FormField {
  name: string;
  label: string;
  type: string;
  component:
    | 'Input'
    | 'Select'
    | 'Checkbox'
    | 'Textarea'
    | 'RadioGroup'
    | 'Range';
  placeholder?: string;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  rows?: number;
  options?: FormOption[];
  validation?: FieldValidation;
}

export interface FormConfig {
  formId: string;
  title: string;
  submitText: string;
  fields: FormField[];
}
