import Form from '@rjsf/mui';
import { RJSFSchema, UiSchema } from '@rjsf/utils';
import validator from '@rjsf/validator-ajv8';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#4a9eff',
    },
    secondary: {
      main: '#9c27b0',
    },
    background: {
      default: '#1a1a1a',
      paper: '#2d2d2d',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

interface FormPreviewProps {
  schema: RJSFSchema;
  uiSchema?: UiSchema;
  formData: any;
  onFormDataChange: (data: any) => void;
}

export function FormPreview({ 
  schema, 
  uiSchema = {}, 
  formData, 
  onFormDataChange 
}: FormPreviewProps) {
  const handleChange = (event: any) => {
    onFormDataChange(event.formData);
  };

  const handleSubmit = (event: any) => {
    console.log('Form submitted:', event.formData);
    alert('Form submitted! Check console for data.');
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div className="form-preview">
        <h3>Form Preview</h3>
        <Paper elevation={3} className="form-container" sx={{ p: 3, backgroundColor: 'background.paper' }}>
          <Form
            schema={schema}
            uiSchema={uiSchema}
            formData={formData}
            validator={validator}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        </Paper>
        
        <Box className="form-data-preview" sx={{ mt: 2 }}>
          <h4>Form Data</h4>
          <pre>{JSON.stringify(formData, null, 2)}</pre>
        </Box>
      </div>
    </ThemeProvider>
  );
}