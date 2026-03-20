// src/App.tsx

import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import cloudflareLogo from "./assets/Cloudflare_Logo.svg";
import honoLogo from "./assets/hono.svg";
import "./App.css";

function App() {
	const [count, setCount] = useState(0);
	const [name, setName] = useState("unknown");

	return (
		<>
			<div style="display:flex;justify-content:center;align-items:center;width:100%;height:100vh;background-color:#111;">
				<h1 style="color:#fff;">Application is under construction</h1>
			</div>
		</>
	);
}

export default App;
