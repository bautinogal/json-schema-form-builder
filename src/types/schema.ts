import { RJSFSchema, UiSchema } from '@rjsf/utils';

export interface FormSchema {
  id: string;
  name: string;
  description?: string;
  schema: RJSFSchema;
  uiSchema?: UiSchema;
  formData?: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface SchemaTemplate {
  id: string;
  name: string;
  description: string;
  schema: RJSFSchema;
  uiSchema?: UiSchema;
  sampleData?: any;
}