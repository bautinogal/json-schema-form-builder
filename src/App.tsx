import { useState, useEffect } from 'react';
import { RJSFSchema, UiSchema } from '@rjsf/utils';
import { SchemaEditor } from './components/SchemaEditor';
import { FormPreview } from './components/FormPreview';
import { ChatBot } from './components/ChatBot';
import { sampleSchemas } from './schemas/samples';
import './App.css';

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState('simple');
  const [schema, setSchema] = useState<RJSFSchema>(sampleSchemas.simple.schema);
  const [uiSchema, setUiSchema] = useState<UiSchema>(sampleSchemas.simple.uiSchema || {});
  const [formData, setFormData] = useState<any>(sampleSchemas.simple.formData || {});
  const [showChat, setShowChat] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openai_api_key') || '');

  const handleTemplateChange = (templateId: string) => {
    const template = sampleSchemas[templateId];
    if (template) {
      setSelectedTemplate(templateId);
      setSchema(template.schema);
      setUiSchema(template.uiSchema || {});
      setFormData(template.formData || {});
    }
  };

  const exportSchema = () => {
    const exportData = {
      schema,
      uiSchema,
      formData
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'form-schema.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importSchema = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string);
          setSchema(imported.schema || {});
          setUiSchema(imported.uiSchema || {});
          setFormData(imported.formData || {});
        } catch (error) {
          alert('Invalid schema file');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSchemaGenerated = (newSchema: RJSFSchema, newUiSchema: UiSchema) => {
    setSchema(newSchema);
    setUiSchema(newUiSchema);
    setFormData({});
  };

  const handleApiKeyChange = (key: string) => {
    setApiKey(key);
    localStorage.setItem('openai_api_key', key);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowChat(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>JSON Schema Form Builder</h1>
        <div className="header-actions">
          <select 
            value={selectedTemplate} 
            onChange={(e) => handleTemplateChange(e.target.value)}
            className="template-selector"
          >
            <option value="simple">Simple Form</option>
            <option value="contact">Contact Form</option>
            <option value="registration">Registration Form</option>
            <option value="survey">Survey Form</option>
            <option value="nested">Nested Objects</option>
            <option value="conditional">Conditional Fields</option>
          </select>
          
          <button onClick={exportSchema} className="btn btn-export">
            Export Schema
          </button>
          
          <label className="btn btn-import">
            Import Schema
            <input 
              type="file" 
              accept=".json"
              onChange={importSchema}
              style={{ display: 'none' }}
            />
          </label>
          
          <button 
            onClick={() => setShowChat(!showChat)} 
            className="btn btn-chat"
            title="Toggle AI Assistant (Cmd/Ctrl + K)"
          >
            🤖 AI Assistant
          </button>
        </div>
      </header>

      <div className="app-content">
        {showChat && (
          <div className="chat-panel">
            <ChatBot
              onSchemaGenerated={handleSchemaGenerated}
              apiKey={apiKey}
              onApiKeyChange={handleApiKeyChange}
              currentSchema={schema}
              currentUiSchema={uiSchema}
            />
          </div>
        )}
        
        <div className="editor-panel">
          <SchemaEditor
            schema={schema}
            uiSchema={uiSchema}
            onSchemaChange={setSchema}
            onUiSchemaChange={setUiSchema}
          />
        </div>
        
        <div className="preview-panel">
          <FormPreview
            schema={schema}
            uiSchema={uiSchema}
            formData={formData}
            onFormDataChange={setFormData}
          />
        </div>
      </div>
    </div>
  );
}

export default App;