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

      let text = "";

      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript + " ";
      }

      setTranscript(text);

    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

  }, [language]);

  function startListening() {

    if (!recognitionRef.current) return;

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