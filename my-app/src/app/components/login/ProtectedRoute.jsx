"use client";

import LoginDialog from "./LoginDialog";
import { useAuth } from "@/context/AuthContext";
import { Alert, Box } from "@mui/material";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, welcomeMessage } = useAuth();

  if (!isAuthenticated) {
    // If not logged in, show the login dialog
    return <LoginDialog />;
  }

  // If logged in, show the page content
  return (
    <>
      {welcomeMessage ? (
        <Box sx={{ mx: { xs: 2, md: 3 }, mt: 2 }}>
          <Alert severity="success">{welcomeMessage}</Alert>
        </Box>
      ) : null}
      {children}
    </>
  );
}
