function ErrorMessage({ message }) {
  return (
    <div className="status-card error-card">
      <span className="error-icon">!</span>
      <h2>No weather found</h2>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
