# Stage 1

## Priority Notification System

### Approach
Notifications are ranked using a priority score based on:
- Type Weight: Placement (3) > Result (2) > Event (1)
- Recency: More recent notifications rank higher within same type

### Formula
Priority Score = (Type Weight × 1,000,000,000) + Unix Timestamp

### How it works
1. Fetch all notifications from the API
2. Calculate priority score for each notification
3. Sort in descending order
4. Return top N notifications

### Folder Structure
- `logging_middleware/` — Reusable logging package
- `notification_app_be/` — Priority algorithm (Stage 1)
- `notification_app_fe/` — React frontend (Stage 2)

### How to run
1. Add ACCESS_TOKEN in .env file
2. Run: `node index.js`