// Adaptador de autenticação pronto para Supabase Magic Link / Firebase Email Link
// Mantenha mode: "local" para uso imediato sem backend.

export const AUTH_CONFIG = {
  mode: "local", // "local" | "supabase" | "firebase"
  supabase: {
    url: "",
    anonKey: "",
    redirectTo: window.location.origin + window.location.pathname
  },
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: ""
  }
};

export async function requestEmailAuth({ email, name }) {
  const cleanEmail = email.trim().toLowerCase();

  if (AUTH_CONFIG.mode === "supabase") {
    const { url, anonKey, redirectTo } = AUTH_CONFIG.supabase;
    if (!url || !anonKey) {
      return { ok: false, error: "Configure supabase.url e supabase.anonKey em auth-config.js." };
    }
    const res = await fetch(`${url}/auth/v1/otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`
      },
      body: JSON.stringify({
        email: cleanEmail,
        create_user: true,
        options: { emailRedirectTo: redirectTo, data: { full_name: name || "" } }
      })
    });
    if (!res.ok) {
      return { ok: false, error: "Falha ao enviar Magic Link pelo Supabase." };
    }
    return {
      ok: true,
      pendingMagicLink: true,
      message: `Enviamos um link de acesso para ${cleanEmail}. Confira sua caixa de entrada.`
    };
  }

  if (AUTH_CONFIG.mode === "firebase") {
    return {
      ok: false,
      error: "Modo Firebase selecionado: conecte o SDK Auth sendSignInLinkToEmail em auth-config.js."
    };
  }

  return {
    ok: true,
    pendingMagicLink: false,
    user: {
      email: cleanEmail,
      name: (name || "").trim() || inferNameFromEmail(cleanEmail),
      provider: "local"
    }
  };
}

export function inferNameFromEmail(email) {
  const base = (email || "").split("@")[0] || "Aluna";
  return base.replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
