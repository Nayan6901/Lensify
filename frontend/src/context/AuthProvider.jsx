import { useReducer } from "react";
import { AuthContext } from "./AuthContext";

// Initial state (starting data)
const initialState = {
  user: null, // Will store user object {name, email, role, etc}
  token: null, // Will store JWT token
  role: null, // "user" or "admin"
  loading: false, // true when fetching data
  error: null, // error messages
};

// Reducer function - it decides what to do with the data
function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        role: action.payload.user.role,
        loading: false,
        error: null,
      };

    case "LOGOUT":
      return {
        ...state,
        user: null,
        token: null,
        role: null,
        loading: false,
        error: null,
      };

    case "SET_LOADING":
      return { ...state, loading: true };

    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };

    case "CLEAR_ERROR":
      return { ...state, error: null };

    default:
      return state;
  }
}

// Provider component
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}
