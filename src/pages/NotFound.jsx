
import { useRouteError, isRouteErrorResponse } from "react-router-dom";
import { Link } from "react-router-dom";

function NotFound() {
  const error = useRouteError();

  const is404 = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="not-found-page">
      <h1>{is404 ? "404 - Page Not Found" : "Something Went Wrong"}</h1>

      <p>
        {is404
          ? "Sorry, the page you are looking for does not exist."
          : "An unexpected error occurred in the application."}
      </p>

      {isRouteErrorResponse(error) && (
        <p>Error Details: {error.status} - {error.statusText}</p>
      )}

      {!isRouteErrorResponse(error) && error?.message && (
        <p>Error Details: {error.message}</p>
      )}

      <Link to="/">Return to Home</Link>
    </div>
  );
}

export default NotFound;
