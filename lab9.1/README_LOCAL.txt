VIETNAMESE STATION — LOCAL VERSION

This version does not send anything to an external server.

DATA:
- dishes are loaded only from the user's api.json
- if api.json has no id field, dishes.js gives stable IDs 1..N

LOCAL STORAGE:
1. Current selected dishes:
   vietnamese-station-selected-dish-ids

2. Order history:
   vietnamese-station-local-orders

FLOW:
1. Open lunch.html
2. Click "Добавить"
3. Selection is saved in localStorage
4. Open order.html
5. The selected dishes are restored and shown
6. Fill the form and click "Отправить"
7. The order is saved locally
8. orders.html shows the local history
9. Подробнее / Редактирование / Удаление also work locally

IMPORTANT:
Because dishes.js uses fetch("api.json"), open the project via a local web
server (for example VS Code Live Server) or deploy it to Netlify/GitHub Pages.
Do not test by double-clicking HTML with file:// if the browser blocks fetch.

No API key is required.
No POST/PUT/DELETE request is sent to any external server.
