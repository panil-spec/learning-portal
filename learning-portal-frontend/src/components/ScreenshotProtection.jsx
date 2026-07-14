import { useEffect } from "react";

function ScreenshotProtection() {

    useEffect(() => {

        // Disable Right Click
        const disableRightClick = (e) => {
            e.preventDefault();
        };

        // Disable Keyboard Shortcuts
        const disableKeys = (e) => {

            // F12
            if (e.key === "F12") {
                e.preventDefault();
            }

            // Ctrl + Shift + I
            if (e.ctrlKey && e.shiftKey && e.key === "I") {
                e.preventDefault();
            }

            // Ctrl + Shift + J
            if (e.ctrlKey && e.shiftKey && e.key === "J") {
                e.preventDefault();
            }

            // Ctrl + U
            if (e.ctrlKey && e.key === "u") {
                e.preventDefault();
            }

            // Ctrl + S
            if (e.ctrlKey && e.key === "s") {
                e.preventDefault();
            }

        };

        document.addEventListener("contextmenu", disableRightClick);
        document.addEventListener("keydown", disableKeys);

        return () => {
            document.removeEventListener("contextmenu", disableRightClick);
            document.removeEventListener("keydown", disableKeys);
        };

    }, []);

    return null;

}

export default ScreenshotProtection;