chrome.action.onClicked.addListener(async ({ windowId, id: tabId }) => {
    try {
        await chrome.tabs.create({ windowId, url: chrome.runtime.getURL('tabs.html') });
    } catch (error) {
        console.error('Could not open Tab Lister:', error);
        await chrome.action.setBadgeText({ tabId, text: '!' });
        return;
    }
    await chrome.action.setBadgeText({ tabId, text: '' });
});
