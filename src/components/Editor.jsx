import { useState } from "react";
import HeadlinePreview from "./HeadlinePreview";

function Editor() {
  const [headline, setHeadline] = useState(
    "City announces new public transport policy"
  );
  const [status, setStatus] = useState("Draft");

  return (
    <main className="page">
      <h1>Newsroom Editor Panel</h1>

      <HeadlinePreview
        headline={headline}
        updateHeadline={setHeadline}
        status={status}
        setStatus={setStatus}
      />
    </main>
  );
}

export default Editor;
