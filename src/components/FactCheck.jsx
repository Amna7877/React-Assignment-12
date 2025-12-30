function FactCheck({ onApprove, reviseHeadline }) {
  const verify = () => {
    onApprove("Verifying...");
    setTimeout(() => {
      onApprove("Approved");
    }, 1500);
  };

  return (
    <div className="actions">
      <button onClick={verify}>Approve Headline</button>
      <button
        className="secondary"
        onClick={() =>
          reviseHeadline("Government reviews transport policy amid concerns")
        }
      >
        Revise
      </button>
    </div>
  );
}

export default FactCheck;
