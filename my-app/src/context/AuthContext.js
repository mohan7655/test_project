"use client";
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const getAgeMessage = (age) => {
  const numericAge = Number(age);

  if (!Number.isFinite(numericAge)) {
    return "Thank you for joining with a sincere interest in Dhamma.";
  }

  if (numericAge < 18) {
    return "May this visit support your early interest in learning with patience and guidance.";
  }

  if (numericAge < 30) {
    return "May this visit support clarity, steadiness, and balanced growth at this stage of life.";
  }

  if (numericAge < 60) {
    return "May this visit support balance and awareness amid your responsibilities.";
  }

  return "May this visit support continued peace, wisdom, and steady practice.";
};

const getGenderAddressMessage = ({ gender, address }) => {
  const normalizedGender = gender?.toLowerCase();
  const genderText =
    normalizedGender === "female"
      ? "as a woman"
      : normalizedGender === "male"
        ? "as a man"
        : "as a practitioner";

  return `Welcome ${genderText} from ${address}.`;
};

const createWelcomeMessage = (profile) => {
  if (!profile?.address) {
    return "";
  }

  return `${getGenderAddressMessage(profile)} ${getAgeMessage(profile.age)}`;
};

const getInitialAuthState = () => {
  if (typeof window === "undefined") {
    return { isAuthenticated: false, userProfile: null };
  }

  const authData = localStorage.getItem("authData");
  if (!authData) {
    return { isAuthenticated: false, userProfile: null };
  }

  try {
    const { timestamp, profile } = JSON.parse(authData);
    const threeHours = 3 * 60 * 60 * 1000; // 3 hours in milliseconds
    const now = Date.now();

    if (now - timestamp < threeHours) {
      return { isAuthenticated: true, userProfile: profile || null };
    }
  } catch {
    // Ignore malformed stored auth data and clear it below.
  }

  localStorage.removeItem("authData");
  return { isAuthenticated: false, userProfile: null };
};

export function AuthProvider({ children }) {
  const [{ isAuthenticated, userProfile }, setAuthState] =
    useState(getInitialAuthState);
  const welcomeMessage = createWelcomeMessage(userProfile);

  const login = (username, password, profile) => {
    if (username === "oldstudent" && password === "behappy") {
      const sanitizedProfile = {
        age: profile.age,
        gender: profile.gender,
        address: profile.address.trim(),
      };
      const authData = {
        timestamp: Date.now(),
        profile: sanitizedProfile,
      };
      localStorage.setItem("authData", JSON.stringify(authData));
      setAuthState({ isAuthenticated: true, userProfile: sanitizedProfile });
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("authData");
    setAuthState({ isAuthenticated: false, userProfile: null });
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, userProfile, welcomeMessage, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};
