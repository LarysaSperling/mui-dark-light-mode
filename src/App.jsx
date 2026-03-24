import React, { useMemo, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Typography, Box, Button } from '@mui/material';
import styled from '@emotion/styled';

const ThemedButton = styled(Button)(({ theme }) => ({
  marginTop: '20px',
  padding: '10px 20px',
  borderRadius: '8px',
  textTransform: 'none',
  fontSize: '16px',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
  },
}));

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          ...(darkMode
            ? {
                background: {
                  default: '#121212',
                  paper: '#1e1e1e',
                },
                primary: {
                  main: '#90caf9',
                },
              }
            : {
                background: {
                  default: '#f5f5f5',
                  paper: '#ffffff',
                },
                primary: {
                  main: '#1976d2',
                },
              }),
        },
        typography: {
          fontFamily: 'Arial, sans-serif',
        },
      }),
    [darkMode]
  );

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.default',
        }}
      >
        <Box
          sx={{
            textAlign: 'center',
            p: 4,
            borderRadius: 2,
            bgcolor: 'background.paper',
            boxShadow: 3,
          }}
        >
          <Typography variant="h3" component="h1">
            {darkMode ? 'Dark Mode' : 'Light Mode'}
          </Typography>

          <ThemedButton variant="contained" onClick={toggleTheme}>
            Toggle Theme
          </ThemedButton>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
