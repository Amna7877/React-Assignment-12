import FactCheck from "./FactCheck";

function HeadlinePreview({ headline, updateHeadline, status, setStatus }) {
  return (
    <section className="card">
      <h2>Headline Preview</h2>
      <p>{headline}</p>
      <span className="status">{status}</span>

      <FactCheck
        onApprove={setStatus}
        reviseHeadline={updateHeadline}
      />
    </section>
  );
}

export default HeadlinePreview;
