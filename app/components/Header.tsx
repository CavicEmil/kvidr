import { useRouteLoaderData, Form, Link } from "react-router";

export default function Header() {
  const { user } = useRouteLoaderData("root");
  return (
    <header className="flex justify-between p-4">
      <Link to="/map" className="font-heading text-herbes-prevence">Kvidr</Link>
      {user
        ? <Form method="post" action="/logout"><button className="text-small">Log ud</button></Form>
        : <Link to="/login" className="text-small">Log ind</Link>}
    </header>
  );
}