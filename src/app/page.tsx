// src/app/page.tsx
import { redirect } from "next/navigation";

export default function RootPage() {
  // In an interview, explain: "I used a server-side redirect
  // to ensure users are immediately sent to the operational hub."
  redirect("/dashboard");

  return null; // This component won't render anything
}
