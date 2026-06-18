"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  DialogActions,
  Typography,
  MenuItem,
} from "@mui/material";
import { useRouter } from "next/navigation";

export default function LoginDialog() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(username, password, { age, gender, address })) {
      // Success! The dialog will close automatically
      // because the parent component will re-render.
      setError(false);
    } else {
      setError(true);
    }
  };

  const handleCancel = () => {
    router.push("/");
  };

  return (
    // The dialog is always "open" because it's only rendered
    // when the user is *not* authenticated.
    <Dialog
      open={true}
      slotProps={{
        paper: { sx: { borderRadius: { xs: 5, sm: 5 } } },
      }}
    >
      <form onSubmit={handleLogin}>
        <DialogTitle>Authentication Required</DialogTitle>
        <DialogContent>
          <Typography variant="body2" gutterBottom>
            Please enter oldstudent credentials and your details to view this page.
          </Typography>
          <TextField
            autoFocus
            margin="dense"
            label="Username"
            type="text"
            fullWidth
            variant="standard"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={error}
            required
          />
          <TextField
            margin="dense"
            label="Password"
            type="password"
            fullWidth
            variant="standard"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={error}
            helperText={error ? "Invalid username or password." : ""}
            required
          />
          <TextField
            margin="dense"
            label="Age"
            type="number"
            fullWidth
            variant="standard"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
            slotProps={{ htmlInput: { min: 1, max: 120 } }}
          />
          <TextField
            select
            margin="dense"
            label="Gender"
            fullWidth
            variant="standard"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            required
          >
            <MenuItem value="female">Female</MenuItem>
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="other">Other</MenuItem>
            <MenuItem value="prefer-not-to-say">Prefer not to say</MenuItem>
          </TextField>
          <TextField
            margin="dense"
            label="Address"
            type="text"
            fullWidth
            multiline
            minRows={2}
            variant="standard"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </DialogContent>

        <DialogActions sx={{ flexDirection: "row" }}>
          <Button onClick={handleCancel} color="error">
            Cancel
          </Button>
          <Button type="submit" onClick={handleLogin}>
            Login
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
