chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getSelectedText") {
    const text = window.getSelection().toString();

    sendResponse({
      text: text,
    });
  }

  return true;
});

document.addEventListener("mouseup", () => {
  const selectedText = window.getSelection().toString().trim();

  if (!selectedText) {
    return;
  }

  chrome.runtime.sendMessage({
    action: "saveSelectedText",
    text: selectedText,
  });
});
