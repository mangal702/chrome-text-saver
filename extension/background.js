const SERVER_URL = "http://127.0.0.1:5000/save";

// ==========================================
// 1. CREATE RIGHT-CLICK MENU
// ==========================================

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "saveText",
    title: "Save to Notes",
    contexts: ["selection"],
  });
});

// ==========================================
// 2. RIGHT-CLICK → SAVE TO NOTES
// ==========================================

chrome.contextMenus.onClicked.addListener(async (info) => {
  if (info.menuItemId !== "saveText") {
    return;
  }

  const selectedText = info.selectionText;

  if (!selectedText) {
    return;
  }

  await saveText(selectedText);
});

// ==========================================
// 3. AUTOMATIC SELECTION
// ==========================================

chrome.runtime.onMessage.addListener(async (message) => {
  if (message.action !== "saveSelectedText") {
    return;
  }

  if (!message.text) {
    return;
  }

  await saveText(message.text);
});

// ==========================================
// 4. KEYBOARD SHORTCUT
// ==========================================

chrome.commands.onCommand.addListener(async (command) => {
  console.log("SHORTCUT RECEIVED:", command);

  if (command !== "save-selected-text") {
    return;
  }

  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab || !tab.id) {
      return;
    }

    const result = await chrome.tabs.sendMessage(tab.id, {
      action: "getSelectedText",
    });

    if (result && result.text) {
      await saveText(result.text);
    }
  } catch (error) {
    console.error("Could not get selected text:", error);
  }
});

// ==========================================
// 5. SEND TEXT TO PYTHON
// ==========================================

async function saveText(text) {
  try {
    const response = await fetch(SERVER_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        text: text,
      }),
    });

    const data = await response.json();

    if (data.success) {
      console.log("Saved successfully:", data.message);
    } else {
      console.error("Save failed:", data.error);
    }
  } catch (error) {
    console.error("Python server is not running:", error);
  }
}
