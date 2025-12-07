// Get DOM elements
const textArea = document.getElementById('textArea');
const copyBtn = document.getElementById('copyBtn');
const pasteBtn = document.getElementById('pasteBtn');
const statusMessage = document.getElementById('statusMessage');

// Function to show status message
function showStatus(message, type = 'success') {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    
    // Clear message after 3 seconds (except for errors)
    if (type !== 'error') {
        setTimeout(() => {
            statusMessage.textContent = '';
            statusMessage.className = 'status-message';
        }, 3000);
    }
}

// Copy functionality
copyBtn.addEventListener('click', async () => {
    try {
        const textToCopy = textArea.value;
        
        // Check if textarea is empty
        if (!textToCopy.trim()) {
            showStatus('⚠️ Textarea is empty!', 'error');
            return;
        }
        
        // Use Clipboard API to copy text
        await navigator.clipboard.writeText(textToCopy);
        
        // Show success message
        showStatus('✅ Copied!', 'success');
        
        // Visual feedback: briefly highlight the button
        copyBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            copyBtn.style.transform = '';
        }, 150);
        
    } catch (error) {
        console.error('Copy failed:', error);
        showStatus('❌ Failed to copy. Please check browser permissions.', 'error');
    }
});

// Paste functionality
pasteBtn.addEventListener('click', async () => {
    try {
        // Use Clipboard API to read text
        const clipboardText = await navigator.clipboard.readText();
        
        // Paste into textarea
        textArea.value = clipboardText;
        
        // Show success message
        showStatus('✅ Pasted!', 'success');
        
        // Focus on textarea and move cursor to end
        textArea.focus();
        textArea.setSelectionRange(textArea.value.length, textArea.value.length);
        
        // Visual feedback: briefly highlight the button
        pasteBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            pasteBtn.style.transform = '';
        }, 150);
        
    } catch (error) {
        console.error('Paste failed:', error);
        
        // Handle different error types
        if (error.name === 'NotAllowedError') {
            showStatus('❌ Paste blocked. Please allow clipboard access.', 'error');
        } else if (error.name === 'NotFoundError') {
            showStatus('❌ No text found in clipboard.', 'error');
        } else {
            showStatus('❌ Failed to paste. Please try again.', 'error');
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+C or Cmd+C to copy
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && document.activeElement === textArea) {
        if (textArea.selectionStart !== textArea.selectionEnd) {
            // If text is selected, let default behavior happen
            return;
        }
        e.preventDefault();
        copyBtn.click();
    }
    
    // Ctrl+V or Cmd+V to paste
    if ((e.ctrlKey || e.metaKey) && e.key === 'v' && document.activeElement === textArea) {
        e.preventDefault();
        pasteBtn.click();
    }
});

// Show info message on load
window.addEventListener('load', () => {
    showStatus('💡 Tip: Use Ctrl+C / Ctrl+V or click the buttons', 'info');
    setTimeout(() => {
        statusMessage.textContent = '';
        statusMessage.className = 'status-message';
    }, 4000);
});

