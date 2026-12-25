import { createRoot } from "react-dom/client";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./shared/base.css";
import "./shared/story.css";
import "./app.css";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
