# `next-bug-activity-preservation`

(written by Sonnet and edited by me)

## The Bug

Route preservation due to Activity caused by Cached Components makes the `<div data-conversation-open="">` element always stay in the DOM, causing the list to never reappear when navigating back.

### Expected Behavior

On small screens:

1. User sees the chat list
2. User clicks on a chat → list hides, chat detail shows
3. User navigates back to `/chat` → chat detail hides, list reappears

### Actual Behavior

On small screens:

1. User sees the chat list
2. User clicks on a chat → list hides, chat detail shows
3. User navigates back to `/chat` → **chat detail stays mounted in the DOM, list remains hidden because `group-has-data-conversation-open/chat:hidden` still matches**

### Technical Details

The layout uses CSS selectors that depend on the presence of DOM elements:

- `.group-has-data-conversation-open/chat:hidden` - hides the list when a chat is open
- `.group-not-has-data-conversation-open/chat:hidden` - hides the detail when no chat is open

Next.js's Activity feature preserves the route component in the DOM (via Cached Components) for navigation performance. This means the `data-conversation-open` attribute remains in the DOM tree even after navigating back to `/chat`, causing the CSS selector to continue matching and keeping the list hidden.

This breaks the expected behavior where navigating back should hide the chat detail page and show the list again.

Disabling the `cacheComponents` config makes the problem go away, but then again who wants that?
