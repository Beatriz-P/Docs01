import React, { useEffect, useState } from "react";
import CodeBlock from "@theme/CodeBlock";

export default function GitHubCode({ url, language="C"}) {
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("No se pudo cargar el código");
        }
        return response.text();
      })
      .then((data) => setCodigo(data))
      .catch((err) => setError(err.message));
  }, [url]);

  if (error) {
    return <p>Error: {error}</p>;
  }

  return <CodeBlock language={language} className="Github-Code"> {codigo}</CodeBlock>;
}