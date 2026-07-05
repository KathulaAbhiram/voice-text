function LanguageSelector({ language, setLanguage }) {

  return (

    <div className="language">

      <label>Select Language</label>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >

        <option value="en-IN">English (India)</option>

        <option value="en-US">English (US)</option>

        <option value="hi-IN">Hindi</option>

        <option value="te-IN">Telugu</option>

      </select>

    </div>

  );

}

export default LanguageSelector;