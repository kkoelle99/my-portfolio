import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container">
      <section className="not-found">
        <p className="eyebrow">Error 404</p>

        <h1>Page Not Found</h1>

        <p>
          The page you are looking for may have moved
          or no longer exists.
        </p>

        <Link to="/" className="button button-primary">
          <ArrowLeft size={18} aria-hidden="true" />
          Return Home
        </Link>
      </section>
    </div>
  );
}