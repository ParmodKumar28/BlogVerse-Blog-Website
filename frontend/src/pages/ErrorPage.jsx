import { useRouteError } from "react-router-dom";
import Message from "../components/ui/Message";

const ErrorPage = () => {
  console.error(useRouteError());

  return (
    <Message
      title="Something broke on our side"
      action={
        <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
          Reload the page
        </button>
      }
    >
      Reloading usually fixes it.
    </Message>
  );
};

export default ErrorPage;
