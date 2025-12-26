import React, { Component, type ReactNode } from 'react';
import { Box, Typography, Button, Container, Card, CardContent } from '@mui/material';
import { ErrorOutline as ErrorIcon } from '@mui/icons-material';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'background.default',
          }}
        >
          <Container maxWidth="sm">
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <ErrorIcon sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
                <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
                  אופס! משהו השתבש
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  אירעה שגיאה בלתי צפויה. אנחנו מתנצלים על אי הנוחות.
                </Typography>
                {this.state.error && (
                  <Box
                    sx={{
                      p: 2,
                      mb: 3,
                      backgroundColor: 'action.hover',
                      borderRadius: 2,
                      textAlign: 'left',
                      fontFamily: 'monospace',
                      fontSize: '0.875rem',
                      overflow: 'auto',
                    }}
                  >
                    {this.state.error.message}
                  </Box>
                )}
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  onClick={this.handleReset}
                >
                  חזרה לדף הבית
                </Button>
              </CardContent>
            </Card>
          </Container>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
