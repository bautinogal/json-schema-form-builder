import { RJSFSchema, UiSchema } from '@rjsf/utils';

interface SampleSchema {
  schema: RJSFSchema;
  uiSchema?: UiSchema;
  formData?: any;
}

export const sampleSchemas: Record<string, SampleSchema> = {
  simple: {
    schema: {
      title: "Simple Form",
      type: "object",
      required: ["firstName", "lastName"],
      properties: {
        firstName: {
          type: "string",
          title: "First Name",
          minLength: 2
        },
        lastName: {
          type: "string",
          title: "Last Name",
          minLength: 2
        },
        age: {
          type: "integer",
          title: "Age",
          minimum: 0,
          maximum: 120
        }
      }
    },
    uiSchema: {
      firstName: {
        "ui:autofocus": true,
        "ui:placeholder": "Enter your first name"
      },
      lastName: {
        "ui:placeholder": "Enter your last name"
      },
      age: {
        "ui:widget": "updown",
        "ui:description": "Your age in years"
      }
    },
    formData: {
      firstName: "John",
      lastName: "Doe",
      age: 30
    }
  },

  contact: {
    schema: {
      title: "Contact Form",
      type: "object",
      required: ["name", "email", "message"],
      properties: {
        name: {
          type: "string",
          title: "Full Name",
          minLength: 3
        },
        email: {
          type: "string",
          format: "email",
          title: "Email Address"
        },
        phone: {
          type: "string",
          title: "Phone Number",
          pattern: "^[\\d\\s\\-\\(\\)\\+]+$"
        },
        subject: {
          type: "string",
          title: "Subject",
          enum: ["General Inquiry", "Support", "Feedback", "Other"]
        },
        message: {
          type: "string",
          title: "Message",
          minLength: 10
        }
      }
    },
    uiSchema: {
      message: {
        "ui:widget": "textarea",
        "ui:rows": 5
      },
      phone: {
        "ui:placeholder": "+1 (555) 123-4567"
      }
    },
    formData: {}
  },

  registration: {
    schema: {
      title: "User Registration",
      type: "object",
      required: ["username", "email", "password", "confirmPassword", "terms"],
      properties: {
        username: {
          type: "string",
          title: "Username",
          minLength: 3,
          maxLength: 20,
          pattern: "^[a-zA-Z0-9_]+$"
        },
        email: {
          type: "string",
          format: "email",
          title: "Email"
        },
        password: {
          type: "string",
          title: "Password",
          minLength: 8
        },
        confirmPassword: {
          type: "string",
          title: "Confirm Password",
          minLength: 8
        },
        birthDate: {
          type: "string",
          format: "date",
          title: "Date of Birth"
        },
        newsletter: {
          type: "boolean",
          title: "Subscribe to newsletter",
          default: false
        },
        terms: {
          type: "boolean",
          title: "I agree to the terms and conditions",
          const: true
        }
      }
    },
    uiSchema: {
      password: {
        "ui:widget": "password"
      },
      confirmPassword: {
        "ui:widget": "password"
      },
      terms: {
        "ui:description": "You must agree to continue"
      }
    },
    formData: {}
  },

  survey: {
    schema: {
      title: "Customer Satisfaction Survey",
      type: "object",
      required: ["rating", "feedback"],
      properties: {
        rating: {
          type: "integer",
          title: "How would you rate our service?",
          minimum: 1,
          maximum: 5,
          enum: [1, 2, 3, 4, 5]
        },
        recommendToFriend: {
          type: "boolean",
          title: "Would you recommend us to a friend?"
        },
        improvements: {
          type: "array",
          title: "What could we improve?",
          items: {
            type: "string",
            enum: [
              "Customer Service",
              "Product Quality",
              "Delivery Speed",
              "Website Experience",
              "Pricing",
              "Other"
            ]
          },
          uniqueItems: true
        },
        feedback: {
          type: "string",
          title: "Additional Feedback"
        }
      }
    },
    uiSchema: {
      rating: {
        "ui:widget": "radio",
        "ui:options": {
          enumNames: ["Very Poor", "Poor", "Average", "Good", "Excellent"]
        }
      },
      improvements: {
        "ui:widget": "checkboxes"
      },
      feedback: {
        "ui:widget": "textarea",
        "ui:rows": 4
      }
    },
    formData: {}
  },

  nested: {
    schema: {
      title: "Company Information",
      type: "object",
      properties: {
        companyName: {
          type: "string",
          title: "Company Name"
        },
        headquarters: {
          type: "object",
          title: "Headquarters",
          properties: {
            street: {
              type: "string",
              title: "Street Address"
            },
            city: {
              type: "string",
              title: "City"
            },
            state: {
              type: "string",
              title: "State/Province"
            },
            zipCode: {
              type: "string",
              title: "ZIP/Postal Code"
            },
            country: {
              type: "string",
              title: "Country"
            }
          }
        },
        employees: {
          type: "array",
          title: "Employees",
          items: {
            type: "object",
            properties: {
              name: {
                type: "string",
                title: "Name"
              },
              position: {
                type: "string",
                title: "Position"
              },
              department: {
                type: "string",
                title: "Department",
                enum: ["Engineering", "Sales", "Marketing", "HR", "Finance"]
              }
            }
          }
        }
      }
    },
    uiSchema: {
      headquarters: {
        "ui:order": ["street", "city", "state", "zipCode", "country"]
      }
    },
    formData: {
      companyName: "Acme Corp",
      headquarters: {
        street: "123 Main St",
        city: "San Francisco",
        state: "CA",
        zipCode: "94105",
        country: "USA"
      },
      employees: [
        {
          name: "Alice Johnson",
          position: "Software Engineer",
          department: "Engineering"
        }
      ]
    }
  },

  conditional: {
    schema: {
      title: "Conditional Fields Example",
      type: "object",
      properties: {
        hasVehicle: {
          type: "boolean",
          title: "Do you own a vehicle?"
        }
      },
      dependencies: {
        hasVehicle: {
          oneOf: [
            {
              properties: {
                hasVehicle: {
                  const: true
                },
                vehicleType: {
                  type: "string",
                  title: "Vehicle Type",
                  enum: ["car", "motorcycle", "truck", "other"]
                },
                vehicleMake: {
                  type: "string",
                  title: "Vehicle Make"
                },
                vehicleModel: {
                  type: "string",
                  title: "Vehicle Model"
                },
                vehicleYear: {
                  type: "integer",
                  title: "Vehicle Year",
                  minimum: 1900,
                  maximum: 2025
                }
              }
            },
            {
              properties: {
                hasVehicle: {
                  const: false
                },
                transportationMode: {
                  type: "string",
                  title: "Primary Mode of Transportation",
                  enum: ["public transit", "bicycle", "walking", "rideshare"]
                }
              }
            }
          ]
        }
      }
    },
    uiSchema: {},
    formData: {
      hasVehicle: false
    }
  }
};