import Editor from '@monaco-editor/react';
import { RJSFSchema, UiSchema } from '@rjsf/utils';

interface SchemaEditorProps {
  schema: RJSFSchema;
  uiSchema: UiSchema;
  onSchemaChange: (schema: RJSFSchema) => void;
  onUiSchemaChange: (uiSchema: UiSchema) => void;
}

export function SchemaEditor({ 
  schema, 
  uiSchema, 
  onSchemaChange, 
  onUiSchemaChange 
}: SchemaEditorProps) {
  const handleSchemaChange = (value: string | undefined) => {
    if (!value) return;
    try {
      const parsed = JSON.parse(value);
      onSchemaChange(parsed);
    } catch (e) {
      console.error('Invalid JSON Schema:', e);
    }
  };

  const handleUiSchemaChange = (value: string | undefined) => {
    if (!value) return;
    try {
      const parsed = JSON.parse(value);
      onUiSchemaChange(parsed);
    } catch (e) {
      console.error('Invalid UI Schema:', e);
    }
  };

  return (
    <div className="schema-editor">
      <div className="editor-section">
        <h3>JSON Schema</h3>
        <Editor
          height="400px"
          language="json"
          theme="vs-dark"
          value={JSON.stringify(schema, null, 2)}
          onChange={handleSchemaChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: 'on',
            automaticLayout: true,
          }}
        />
      </div>
      
      <div className="editor-section">
        <h3>UI Schema (Optional)</h3>
        <Editor
          height="300px"
          language="json"
          theme="vs-dark"
          value={JSON.stringify(uiSchema, null, 2)}
          onChange={handleUiSchemaChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: 'on',
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
}