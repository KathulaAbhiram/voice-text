import "./App.css";
import { useEffect, useRef, useState } from "react";

import Header from "./components/Header";
import Controls from "./components/Controls";
import TranscriptBox from "./components/TranscriptBox";
import LanguageSelector from "./components/LanguageSelector";
import ThemeToggle from "./components/ThemeToggle";

function App() {

  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState("en-IN");
  const shouldRestart = useRef(false);
  const recognitionRef = useRef(null);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {

    if (darkMode) {

        document.body.classList.add("dark");

        localStorage.setItem("theme", "dark");

    } else {

        document.body.classList.remove("dark");

        localStorage.setItem("theme", "light");

    }

  }, [darkMode]);

  useEffect(() => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;

    recognition.onresult = (event) => {
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {

          if (event.results[i].isFinal) {

              finalTranscript += event.results[i][0].transcript + " ";

          }

      }

      if (finalTranscript) {

          setTranscript(prev => prev + finalTranscript);

      }

    };

    recognition.onend = () => {

      if (shouldRestart.current) {

        setTimeout(() => {

          try {

            recognition.start();

          } catch (e) {}

        }, 200);

      } else {

        setIsListening(false);

      }

    };
    recognition.onerror = (event) => {

      if (event.error === "aborted") return;

      if (event.error === "no-speech") return;

      console.log(event.error);

    };

    recognitionRef.current = recognition;

  }, [language]);

  function startListening() {

    if (!recognitionRef.current) return;
    shouldRestart.current = true;
    recognitionRef.current.start();
    setIsListening(true);

  }

  function copyText() {

    navigator.clipboard.writeText(transcript);

    alert("Copied to clipboard!");

  }

  function clearText() {

    setTranscript("");

  }

  function downloadText() {

    const element = document.createElement("a");

    const file = new Blob([transcript], {
      type: "text/plain"
    });

    element.href = URL.createObjectURL(file);

    element.download = "transcript.txt";

    document.body.appendChild(element);

    element.click();

  }

  function stopListening() {
    shouldRestart.current = false;
    recognitionRef.current.stop();
    setIsListening(false);

  }

  return (

    <div className="container">

      <div className="header">
          <Header />
          <ThemeToggle
              darkMode={darkMode}
              setDarkMode={setDarkMode}
          />
      </div>

      <LanguageSelector
        language={language}
        setLanguage={setLanguage}
      />

      <Controls
        isListening={isListening}
        startListening={startListening}
        stopListening={stopListening}
      />

      <TranscriptBox
        transcript={transcript}
        copyText={copyText}
        clearText={clearText}
        downloadText={downloadText}
      />

    </div>

  );

}

export default App;