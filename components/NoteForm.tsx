"use client";

import { useState } from "react";

export default function NoteForm() {
    const [text, setText] = useState<string>("");

    async function sendNote() {
        await fetch("/api/hello", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ text }),
        });
    }

    return (
        <div>
            <input
                type="text"
                value={text}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setText(e.target.value)
                }
                placeholder="Enter text"
            />

            <button onClick={sendNote}>Send</button>
        </div>
    );
}