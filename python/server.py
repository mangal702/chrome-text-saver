from flask import Flask, request, jsonify
from datetime import datetime
from pathlib import Path
import re

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent

WORDS_FILE = BASE_DIR / "words.txt"
NOTES_FILE = BASE_DIR / "notes.txt"


@app.route("/save", methods=["POST"])
def save_text():

    try:

        data = request.get_json()

        if not data or "text" not in data:
            return jsonify({
                "success": False,
                "error": "No text received"
            }), 400

        text = data["text"].strip()

        if not text:
            return jsonify({
                "success": False,
                "error": "Empty selection"
            }), 400


        # Current date and time
        timestamp = datetime.now().strftime(
            "%d-%m-%Y %I:%M:%S %p"
        )


        # Check whether selection is exactly ONE alphabet word
        is_word = bool(
            re.fullmatch(r"[A-Za-z]+", text)
        )


        if is_word:

            # Save to words.txt
            with open(
                WORDS_FILE,
                "a",
                encoding="utf-8"
            ) as file:

                file.write(
                    f"{text.lower()} | Saved: {timestamp}\n"
                )


            print(f"WORD → {text}")

            return jsonify({
                "success": True,
                "type": "word",
                "message": "Saved to words.txt"
            })


        else:

            # Save everything else to notes.txt
            with open(
                NOTES_FILE,
                "a",
                encoding="utf-8"
            ) as file:

                file.write(
                    "\n"
                    + "=" * 60
                    + "\n"
                    + f"Saved: {timestamp}\n"
                    + "=" * 60
                    + "\n"
                    + text
                    + "\n"
                )


            print(f"NOTE → {text}")

            return jsonify({
                "success": True,
                "type": "note",
                "message": "Saved to notes.txt"
            })


    except Exception as error:

        print("ERROR:", error)

        return jsonify({
            "success": False,
            "error": str(error)
        }), 500


@app.route("/status")
def status():

    return jsonify({
        "running": True
    })


if __name__ == "__main__":

    print("=" * 50)
    print("Chrome Text Saver")
    print("=" * 50)

    print("Server:")
    print("http://127.0.0.1:5000")

    print("Words:")
    print(WORDS_FILE)

    print("Notes:")
    print(NOTES_FILE)

    print("=" * 50)

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )