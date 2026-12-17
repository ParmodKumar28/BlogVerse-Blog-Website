const Message = ({ title, children, action }) => (
  <div className="mx-auto max-w-md px-4 py-20 text-center">
    <h2 className="font-display text-3xl font-bold">{title}</h2>
    <p className="mt-3 text-muted">{children}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default Message;
