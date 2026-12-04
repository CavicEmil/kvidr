// app/routes/login.tsx
import { Form, useActionData, useNavigation, redirect } from "react-router";
import { signIn } from "../api/auth";

export async function clientAction({ request }: { request: Request }) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "");
  const password = String(form.get("password") ?? "");

  const { error } = await signIn(email, password);
  if (error) {
    return { error: "Forkert e-mail eller adgangskode." };   
  }

  const redirectTo = new URL(request.url).searchParams.get("redirectTo") ?? "/map";
  return redirect(redirectTo);
}

export default function Login() {
  const action = useActionData<typeof clientAction>();
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";

  return (
    <Form method="post" className="flex flex-col gap-related max-w-sm mx-auto p-4">
      <h1 className="text-heading font-heading text-herbes-prevence">Log ind</h1>

      <label htmlFor="email" className="text-small">E-mail</label>
      <input id="email" name="email" type="email" required autoComplete="email"
        className="rounded-card bg-white p-3" />

      <label htmlFor="password" className="text-small">Adgangskode</label>
      <input id="password" name="password" type="password" required
        autoComplete="current-password" className="rounded-card bg-white p-3" />

      {action?.error && (
        <p role="alert" className="text-small text-radish-lips">{action.error}</p>
      )}

      <button type="submit" disabled={submitting}
        className="rounded-button bg-herbes-prevence p-3 text-white-lilac disabled:opacity-60">
        {submitting ? "Logger ind…" : "Log ind"}
      </button>
    </Form>
  );
}