import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import WatchVideo from "./pages/WatchVideo";
import ScreenshotProtection from "./components/ScreenshotProtection";

function App() {

    return (

        <BrowserRouter>

            <ScreenshotProtection />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/watch/:id" element={<WatchVideo />} />

            </Routes>

        </BrowserRouter>

    );

}

export default App;