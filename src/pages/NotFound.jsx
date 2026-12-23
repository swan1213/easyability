import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";

export default function NotFound() {
  return (
    <>
      <PageHeader crumb="Page not found" title="Page not found">
        Sorry, we couldn’t find that page.
      </PageHeader>
      <div className="container page-body">
        <p><Link to="/">Go to the home page</Link> or use the menu above.</p>
      </div>
    </>
  );
}
