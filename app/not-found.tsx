// app/not-found.tsx
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export default async function NotFoundPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session) {
    // Si el usuario tiene una sesión, lo enviamos a la página principal del dashboard
    redirect("/dashboard");
  } else {
    // Si no tiene una sesión, lo enviamos a la página de autenticación
    redirect("/auth");
  }

  // De forma predeterminada, Next.js necesita que un componente retorne JSX, pero
  // la función `redirect` se encarga de detener la renderización.
  return null;
}
