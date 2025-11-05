import { createUserWithEmailAndPassword, updateProfile, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/config/firebaseConfig";

export interface RegisterUserData {
  username: string;
  email: string;
  password: string;
}

export const registerUser = async ({ username, email, password }: RegisterUserData) => {
  try {
    // Create user with email and password
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    console.log("user credentials", userCredential)
    
    // Update user profile with username
    await updateProfile(userCredential.user, {
      displayName: username,
    });

    return {
      success: true,
      user: userCredential.user,
    };
  } catch (error: any) {
    // Handle Firebase errors
    let errorMessage = "An error occurred during registration";
    
    if (error.code === "auth/email-already-in-use") {
      errorMessage = "This email is already registered";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "Invalid email address";
    } else if (error.code === "auth/weak-password") {
      errorMessage = "Password should be at least 6 characters";
    } else if (error.code === "auth/network-request-failed") {
      errorMessage = "Network error. Please check your connection";
    }

    return {
      success: false,
      error: errorMessage,
    };
  }
};

export interface LoginUserData {
  email: string;
  password: string;
}

export const loginUser = async ({ email, password }: LoginUserData) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    return {
      success: true,
      user: userCredential.user,
    };
  } catch (error: any) {
    let errorMessage = "An error occurred during login";
    
    if (error.code === "auth/invalid-credential" || error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
      errorMessage = "Invalid email or password";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "Invalid email address";
    } else if (error.code === "auth/user-disabled") {
      errorMessage = "This account has been disabled";
    } else if (error.code === "auth/too-many-requests") {
      errorMessage = "Too many failed attempts. Please try again later";
    } else if (error.code === "auth/network-request-failed") {
      errorMessage = "Network error. Please check your connection";
    }

    return {
      success: false,
      error: errorMessage,
    };
  }
};
