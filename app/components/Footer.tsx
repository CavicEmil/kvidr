import { NavLink } from "react-router";

const items = [
  { to: "/map", label: "Kort" },
  { to: "/dashboard", label: "Oversigt" },
  { to: "/profile", label: "Profil" },
];

export default function Footer() {
  return (
    <nav id="footer-nav" aria-label="Hovednavigation">
      <div className="connected-buttons">
        {items.map(({ to, label }) => (
          <NavLink key={to} to={to} className="btn">
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}