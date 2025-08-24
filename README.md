# JSON Schema Form Builder

A powerful, AI-powered form builder that generates forms using JSON Schema and React JSON Schema Form (RJSF) with Material-UI styling.

## 🚀 Features

- **AI-Powered Form Generation** - Describe your form in natural language and let AI generate the JSON Schema
- **Real-time Preview** - See your form update instantly as you edit the schema
- **Material-UI Styling** - Beautiful, professional forms with Material Design
- **Context-Aware AI** - The AI remembers your conversation and can iterate on existing forms
- **JSON Schema Editor** - Built-in Monaco editor with syntax highlighting
- **Import/Export** - Save and load form schemas as JSON files
- **Pre-built Templates** - Start with common form types (contact, registration, survey, etc.)

## 🛠️ Built With

- **React 18** + **TypeScript**
- **Vite** for fast development and building
- **@rjsf/mui** - React JSON Schema Form with Material-UI theme
- **Material-UI (MUI)** for styling
- **Monaco Editor** for code editing
- **OpenAI API** for AI form generation

## 🤖 AI Assistant

The built-in AI assistant can help you:
- Create forms from natural language descriptions
- Add, remove, or modify form fields
- Apply validation rules and constraints
- Customize form appearance and behavior

### Examples:
- "Create a job application form with file upload"
- "Add validation to the email field"
- "Make the phone number optional"
- "Add a dropdown for country selection"

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- OpenAI API key (for AI features)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/json-schema-form-builder.git
cd json-schema-form-builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

5. To use AI features, get your OpenAI API key from https://platform.openai.com and enter it in the AI Assistant panel.

## 📖 Usage

1. **Choose a Template** - Select from pre-built templates or start from scratch
2. **Use AI Assistant** - Click the "🤖 AI Assistant" button or press Cmd/Ctrl + K
3. **Edit Schemas** - Manually edit JSON Schema and UI Schema in the left panel
4. **Preview Forms** - See live form preview on the right
5. **Export/Import** - Save your schemas as JSON files

## 🏗️ Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📝 JSON Schema Support

This tool supports JSON Schema Draft 7 with the following features:
- All basic types (string, number, boolean, array, object)
- Validation keywords (required, minLength, pattern, etc.)
- Conditional schemas (if/then/else, dependencies)
- Custom UI widgets via UI Schema

## 🎨 Customization

You can customize the Material-UI theme by editing the theme in `src/components/FormPreview.tsx`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React JSON Schema Form](https://github.com/rjsf-team/react-jsonschema-form)
- [Material-UI](https://mui.com/)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [OpenAI](https://openai.com/)

---

Built with ❤️ for developers who want to create beautiful forms quickly.