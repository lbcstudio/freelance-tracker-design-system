import { useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type OAuthResult = { data: { redirect_url?: string; redirect_to?: string; client?: { name?: string; redirect_uri?: string } ; scope?: string } | null; error: { message: string } | null };
type OAuthApi = {
  getAuthorizationDetails: (id: string) => Promise<OAuthResult>;
  approveAuthorization: (id: string) => Promise<OAuthResult>;
  denyAuthorization: (id: string) => Promise<OAuthResult>;
};
const oauth = () => (supabase.auth as unknown as { oauth: OAuthApi }).oauth;

export const Route = createFileRoute("/.lovable/oauth/consent")({
  // SSR has no localStorage session and would redirect signed-in users.
  ssr: false,
  validateSearch: (s: Record<string, unknown>) => ({
    authorization_id: typeof s["authorization_id"] === "string" ? s["authorization_id"] : "",
  }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("Brak identyfikatora autoryzacji.");
    const { data } = await supabase.auth.getSession();
    const next = location.pathname + location.searchStr;
    if (!data.session) throw redirect({ to: "/login", search: { next } });
  },
  loader: async ({ location }) => {
    const authorizationId = new URLSearchParams(location.searchStr).get("authorization_id") ?? "";
    const { data, error } = await oauth().getAuthorizationDetails(authorizationId);
    if (error) throw new Error(error.message);
    const immediate = data?.redirect_url ?? data?.redirect_to;
    if (immediate && !data?.client) throw redirect({ href: immediate });
    const { data: user } = await supabase.auth.getUser();
    return { client: data?.client ?? null, scope: data?.scope ?? "", email: user.user?.email ?? "" };
  },
  component: Consent,
  errorComponent: ({ error }) => (
    <div className="glass-card mx-auto max-w-md p-6 text-sm">
      Nie udało się wczytać prośby o autoryzację (mogła wygasnąć): {error instanceof Error ? error.message : String(error)}
    </div>
  ),
});

const SCOPE_LABELS: Record<string, string> = { openid: "Potwierdzenie tożsamości", email: "Twój adres e-mail", profile: "Podstawowy profil" };

function Consent() {
  const details = Route.useLoaderData();
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clientName = details.client?.name ?? "Aplikacja";

  async function decide(approve: boolean) {
    setBusy(true);
    setError(null);
    const { data, error } = approve ? await oauth().approveAuthorization(authorization_id) : await oauth().denyAuthorization(authorization_id);
    if (error) { setBusy(false); setError(error.message); return; }
    const target = data?.redirect_url ?? data?.redirect_to;
    if (!target) { setBusy(false); setError("Serwer autoryzacji nie zwrócił adresu powrotu."); return; }
    window.location.href = target;
  }

  const scopes = details.scope.split(" ").filter(Boolean);
  return (
    <div className="glass-card mx-auto max-w-md space-y-4 p-6">
      <h1 className="text-2xl font-light">Połącz {clientName} z FreelanceTracker Design System</h1>
      <p className="text-sm text-muted-foreground">Zalogowano jako {details.email}. {clientName} będzie mógł korzystać z narzędzi Design Systemu w Twoim imieniu.</p>
      {details.client?.redirect_uri && <p className="font-mono text-xs text-muted-foreground">{details.client.redirect_uri}</p>}
      {scopes.length > 0 && (
        <ul className="ios-group text-sm">{scopes.map((s) => <li key={s} className="px-4 py-2.5">{SCOPE_LABELS[s] ?? `Dodatkowe uprawnienie: ${s}`}</li>)}</ul>
      )}
      <p className="text-xs text-muted-foreground">To nie omija uprawnień aplikacji.</p>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="flex gap-2">
        <Button disabled={busy} onClick={() => void decide(true)}>Zatwierdź</Button>
        <Button variant="secondary" disabled={busy} onClick={() => void decide(false)}>Anuluj połączenie</Button>
      </div>
    </div>
  );
}
