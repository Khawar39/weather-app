function LoadingMessage() {
  return (
    <div className="status-card loading-card">
      <div className="pulse-loader">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <h2>Looking outside...</h2>
      <p>Fetching the latest weather for your city.</p>
    </div>
  );
}

export default LoadingMessage;
