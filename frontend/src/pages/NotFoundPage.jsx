import { Link } from "react-router-dom";
import Message from "../components/ui/Message";

const NotFoundPage = () => (
  <Message title="This page is torn out" action={<Link to="/" className="btn-primary">Back to the stories</Link>}>
    Error 404. The link may be old, or the article was deleted.
  </Message>
);

export default NotFoundPage;
