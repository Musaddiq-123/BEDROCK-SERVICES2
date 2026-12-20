BEDROCK PROPERTY SERVICES WEBSITE

FOLDER STRUCTURE
----------------
index.html       Home page
services.html    Services page
process.html     Process and service standards page
quote.html       Quote request page
css/style.css    Shared website styling
js/quote.js      EmailJS quote form submission

HOW TO OPEN
-----------
1. Extract the bedrock-property-services folder.
2. Open index.html in a browser to preview the pages.
3. Use the navigation menu to move between pages.

DEPLOYMENT NOTES
----------------
- Keep the css and js folders in their current locations.
- The EmailJS browser library is loaded before js/quote.js on quote.html.
- Quote requests are sent using the EmailJS service and template configured in js/quote.js.
- Test quote submissions on the deployed website after deployment.
- Do not publish private account passwords or secret keys in website files.
