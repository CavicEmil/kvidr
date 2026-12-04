import { redirect } from "react-router";
import { signOut } from "../api/auth";

export async function clientAction() {
  await signOut();
  return redirect("/login");
}