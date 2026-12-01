# 1. What does Row Level Security do that hiding the key does not?
Since it runs in the browser, the publishable anon key has to ship inside client-side JavaScript where anyone can read it in DevTools. It cannot be hidden. 

In Row Level Security, even with the publishable key, an anonymous browser request can only run SELECT on products and is blocked from reading orders or order_items`

# 2. Your one computed field: why does it belong in the ViewModel instead of a column in the table?
Our computed field isLowStock in CatalogViewModel.js flags slots where stock > 0 && stock <= 2. If it is saved in the database,it has to be updated every time stock changes. Putting it in enrichProduct() inside the ViewModel keeps the rule in one spot that's easy to check and update.

# 3. A search with no matches came back `200` with an empty array. Why is that correct?
An HTTP 200 means the Supabase REST query was valid and the database succeeded. It simply did not find any matching rows. If you treat [] as an error, the users might think the server broke. Instead, the ViewModel maps an empty array to the empty UI state with a "Clear filters" button.

# 4. Which of the four states was hardest to build, and what did you learn?
The error state was the hardest to build especially while debugging a blank screen from a Babel module syntax issue and the initial HTTP 404. I learned how try in the ViewModel catches both bad HTTP status codes and network failures cleanly. This allows the UI to render a Retry button instead of crashing.

# 5. Name the file holding each layer in your repo, and give one line each on what it does.
- Model: Sends fetch requests to Supabase PostgREST with the apikey header and returns parsed JSON rows.
- ViewModel: Manages react state, search/category filters, and the isLowStock flag.
- View: Renders the Home, List, and Detail screens and all four states with zero fetch calls.

# 6. Name one thing that is worse about this build than your group's GC2 build, specifically.
This build has no backend booking endpoint unlike my group's GC2 build so users cannot create live reservatios yet and they can only browse through the different chargers. 