import React, { useState } from "react";

export default function App() {
  const [sentence1, setSentence1] = useState("");
  const [sentence2, setSentence2] = useState("");
  const [customWords, setCustomWords] = useState({});
  const [result1, setResult1] = useState("");
  const [result2, setResult2] = useState("");
  const [emoji, setEmoji] = useState("😊");

  const positiveWords = ["happy", "awesome", "great", "good", "love"];
  const negativeWords = ["sad", "bad", "terrible", "awful", "hate"];

  const analyzeSentiment = (text, custom = false) => {
    let score = 0;
    const words = text.toLowerCase().split(/\W+/);

    words.forEach((word) => {
      if (custom && customWords[word] === "pos") score++;
      else if (custom && customWords[word] === "neg") score--;
      else if (positiveWords.includes(word)) score++;
      else if (negativeWords.includes(word)) score--;
    });

    if (score > 0) return "Positive";
    if (score < 0) return "Negative";
    return "Neutral";
  };

  const handleAnalyze1 = () => {
    const sentiment = analyzeSentiment(sentence1);
    setResult1(sentiment);
    setEmoji(sentiment === "Positive" ? "😊" : sentiment === "Negative" ? "☹️" : "😐");
  };

  const handleAnalyze2 = () => {
    const sentiment = analyzeSentiment(sentence2, true);
    setResult2(sentiment);
    setEmoji(sentiment === "Positive" ? "😊" : sentiment === "Negative" ? "☹️" : "😐");
  };

  const teachWord = (word, label) => {
    setCustomWords((prev) => ({ ...prev, [word.toLowerCase()]: label }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 to-purple-200 text-gray-800 flex flex-col items-center p-6">
      <header className="text-center mb-6">
        <h1 className="text-4xl font-bold">{emoji} Sentiment Explorer Dashboard</h1>
        <p className="text-lg mt-2">Learn how computers read emotions in words!</p>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
        {/* Approach 1 Card */}
        <section className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-3">Approach 1: Word List + Rules</h2>
          <input
            type="text"
            value={sentence1}
            onChange={(e) => setSentence1(e.target.value)}
            placeholder="Type a sentence"
            className="w-full p-2 border rounded-lg mb-3"
          />
          <button
            onClick={handleAnalyze1}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Analyze Sentiment
          </button>
          <p className="text-xl font-bold mt-4">{result1}</p>
        </section>

        {/* Approach 2 Card */}
        <section className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-3">Approach 2: Teach Me Words</h2>
          <div className="flex gap-2 mb-3">
            <input
              id="word"
              placeholder="New Word"
              size="10"
              className="p-2 border rounded-lg flex-1"
            />
            <select id="label" className="p-2 border rounded-lg">
              <option value="pos">Positive</option>
              <option value="neg">Negative</option>
            </select>
            <button
              onClick={() => {
                const word = document.getElementById("word").value;
                const label = document.getElementById("label").value;
                teachWord(word, label);
              }}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Teach
            </button>
          </div>
          <input
            type="text"
            value={sentence2}
            onChange={(e) => setSentence2(e.target.value)}
            placeholder="Type a sentence"
            className="w-full p-2 border rounded-lg mb-3"
          />
          <button
            onClick={handleAnalyze2}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Analyze Sentiment
          </button>
          <p className="text-xl font-bold mt-4">{result2}</p>
        </section>
      </main>

      <footer className="mt-6 text-sm text-gray-600">
  
      </footer>
    </div>
  );
}
