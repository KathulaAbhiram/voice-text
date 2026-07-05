import {
  FaCopy,
  FaDownload,
  FaTrash,
} from "react-icons/fa";

function TranscriptBox({
  transcript,
  copyText,
  clearText,
  downloadText,
}) {

  const words = transcript.trim()
    ? transcript.trim().split(/\s+/).length
    : 0;

  const chars = transcript.length;

  return (

    <section className="transcriptCard">

      <div className="cardHeader">

        <h3>📝 Transcript</h3>

      </div>

      <div className="transcriptBody">

        {
          transcript
            ? (
              <p>{transcript}</p>
            )
            : (
              <p className="placeholder">
                Start speaking...
                <br /><br />
                Your converted text will appear here.
              </p>
            )
        }

      </div>

      <div className="stats">

        <div>
          <strong>{words}</strong>
          <span>Words</span>
        </div>

        <div>
          <strong>{chars}</strong>
          <span>Characters</span>
        </div>

      </div>

      <div className="actionButtons">

        <button onClick={copyText}>
          <FaCopy />
          <small>Copy</small>
        </button>

        <button onClick={downloadText}>
          <FaDownload />
          <small>Save</small>
        </button>

        <button onClick={clearText}>
          <FaTrash />
          <small>Clear</small>
        </button>

      </div>

    </section>

  );

}

export default TranscriptBox;