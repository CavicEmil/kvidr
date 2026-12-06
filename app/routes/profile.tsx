import { Link } from "react-router";
import { requireUser } from "../api/auth";
import type { Route } from "./+types/dashboard";
import gandalf from "../../assets/gandalf.gif";

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  await requireUser({ request });   
  return null;
}

export default function Dashboard() {
  return (
    <div className="fixed inset-0 dark:bg-midnight-edition">
      <img
        src={gandalf}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-auto w-full object-fit translate-y-[40dvh]"
      />
      <div className="relative flex h-full flex-col items-center justify-end pb-[20vh]">
        <Link to="/map"
          className="rounded-button bg-herbes-prevence px-6 py-3 text-white-lilac
                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-decor-yellow">
          Tilbage
        </Link>
      </div>
    </div>
  );
}