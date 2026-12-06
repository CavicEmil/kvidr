import { useRouteLoaderData, Form, Link } from "react-router";
import ThemeToggle from "./ThemeToggle";
import logo from "../../assets/kvidr.png";

export default function Header() {
  const { user } = useRouteLoaderData("root");
  return (
    <header className="flex justify-between p-4">
      <ThemeToggle />
      <Link to="/map" className="font-heading text-herbes-prevence">
        <img src={logo} className="w-30vdh h-auto" /> 
      </Link>
      {user
        ? <Form method="post" action="/logout"><button className="text-small">Log ud</button></Form>
        : <Link to="/login" className="text-small">Log ind</Link>}
    </header>
  );
}