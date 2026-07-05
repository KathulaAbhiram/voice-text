import { FaMicrophone, FaStop } from "react-icons/fa";

function Controls({
  isListening,
  startListening,
  stopListening,
}) {
  return (
    <section className="controls">

      <button
        className={
          isListening
            ? "micButton listening"
            : "micButton"
        }
        onClick={
          isListening
            ? stopListening
            : startListening
        }
      >
        {
          isListening
            ? <FaStop size={32}/>
            : <FaMicrophone size={32}/>
        }
      </button>

      <h2>
        {
          isListening
            ? "Listening..."
            : "Tap to Speak"
        }
      </h2>

      <div className="status">

        <span
          className={
            isListening
              ? "dot active"
              : "dot"
          }
        />

        {
          isListening
            ? "Microphone Active"
            : "Ready"
        }

      </div>

    </section>
  );
}

export default Controls;