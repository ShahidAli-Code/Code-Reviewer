import "./App.css";
import Prism from "prismjs";
import { useState } from "react";
import Editor from "react-simple-code-editor";
import axios from "axios";
import MarkDown from "react-markdown";
import "highlight.js/styles/github-dark.css";

// Import Prism CSS (theme)
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-javascript";
import rehypeHighlight from "rehype-highlight";

// Highlight function
const highlightCode = (code) =>
  Prism.highlight(code, Prism.languages.javascript, "javascript");

function App() {
  const [code, setCode] = useState(`const sum = (a, b) => a + b;`);
  const [output, setOutput] = useState(
    `Your Code review will be Displayed Here!!`
  );

  async function codeReview() {
    const response = await axios.post(
      "http://localhost:3000/ai/get-review",
      { code },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    setOutput(response.data);
  }

  return (
    <main>
      <div className="left">
        <div className="editor-container">
          <Editor
            value={code}
            className="editor"
            onValueChange={setCode}
            highlight={highlightCode}
            padding={10}
            style={{
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: 14,
              backgroundColor: "#2d2d2d",
              color: "#f8f8f2",
            }}
          />
        </div>
        <button className="button" onClick={codeReview}>
          Review
        </button>
      </div>
      <div className="right">
        <MarkDown rehypePlugins={rehypeHighlight}>{output}</MarkDown>
      </div>
    </main>
  );
}

export default App;
