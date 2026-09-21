import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Callback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Reaching this route means the backend already completed the OAuth
    // exchange and set the auth session cookie before redirecting here.
    // Actual login state is verified by AuthContext via that cookie, so
    // there's nothing to read from the URL.
    navigate("/");
  }, [navigate]);

  return <div>Processing login...</div>;
};

export default Callback;
