import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getGoogleAuthConfig, googleAuthUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";

const GSI_SRC = "https://accounts.google.com/gsi/client";

const loadGoogleScript = () =>
  new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) {
      resolve();
      return;
    }
    const existing = document.querySelector(`script[src="${GSI_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Google script")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = GSI_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google Sign-In"));
    document.head.appendChild(script);
  });

const GoogleAuthButton = ({ mode = "signin", onError }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [clientId, setClientId] = useState(
    String(process.env.REACT_APP_GOOGLE_CLIENT_ID || "").trim()
  );
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    if (!clientId) {
      getGoogleAuthConfig()
        .then((cfg) => {
          if (active && cfg?.clientId) {
            setClientId(String(cfg.clientId).trim());
          }
        })
        .catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [clientId]);

  useEffect(() => {
    if (clientId) {
      loadGoogleScript().catch(() => {});
    }
  }, [clientId]);

  const handleGoogleClick = async () => {
    if (onError) onError("");
    if (!clientId) {
      if (onError) {
        onError(
          "Google Sign-In is not configured yet. Set GOOGLE_CLIENT_ID in backend/.env (or Render) and REACT_APP_GOOGLE_CLIENT_ID in Vercel."
        );
      }
      return;
    }

    setBusy(true);
    try {
      await loadGoogleScript();
      if (!window.google?.accounts?.oauth2) {
        throw new Error("Google OAuth client unavailable. Check ad-blocker or popup settings.");
      }

      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: "openid email profile",
        callback: async (tokenResponse) => {
          if (tokenResponse?.error || !tokenResponse?.access_token) {
            setBusy(false);
            if (onError && tokenResponse?.error !== "popup_closed_by_user") {
              onError("Google authentication was cancelled or denied.");
            }
            return;
          }

          try {
            const data = await googleAuthUser({
              accessToken: tokenResponse.access_token,
            });
            login(data.token, {
              _id: data.userId || data._id,
              name: data.name,
              email: data.email,
              avatar: data.avatar,
              authProvider: data.authProvider,
              targetRole: data.targetRole,
              preferredLanguage: data.preferredLanguage,
              bio: data.bio,
            });
            navigate("/dashboard");
          } catch (err) {
            if (onError) {
              onError(
                err.response?.data?.message ||
                  "Google sign-in failed. Please try again."
              );
            }
          } finally {
            setBusy(false);
          }
        },
        error_callback: () => {
          setBusy(false);
        },
      });

      tokenClient.requestAccessToken({ prompt: "select_account" });
    } catch (err) {
      setBusy(false);
      if (onError) {
        onError(err.message || "Could not launch Google Sign-In.");
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleClick}
      disabled={busy}
      className="w-full py-2.5 px-4 rounded-xl bg-cream-100 hover:bg-cream-200 dark:bg-obsidian-850 dark:hover:bg-obsidian-800 border border-cream-300 dark:border-obsidian-700 text-stone-800 dark:text-cream-50 text-sm font-semibold flex items-center justify-center gap-3 transition-colors disabled:opacity-60"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.37 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
        />
      </svg>
      <span>
        {busy
          ? "Connecting to Google..."
          : mode === "signup"
          ? "Sign up with Google"
          : "Sign in with Google"}
      </span>
    </button>
  );
};

export default GoogleAuthButton;
