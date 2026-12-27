# Switchyard · A store for two kinds of customer

A buyer asks an assistant to find a quiet US keyboard under $100. The assistant recommends the cheapest one it sees. The shopper follows the link and discovers it sold out. Your team has one release cycle to explain the mistake, fix the experience and decide whether page tools are worth maintaining.

Build a small, local storefront that works for someone using a keyboard, a client fetching a URL and an agent operating a browser. Keep the same six products across the project. You choose the stack. A framework is optional. Before adding infrastructure, name the question it will help answer.

## People you are designing for

- **Nora, buyer.** Needs a silent US keyboard. A UK layout or a sold-out deal wastes her time. She wants to review the choice herself.
- **Luis, support engineer.** Shares product URLs, including old ones. Needs to tell whether a page disappeared or an item sold out.
- **Mina, store operator.** Changes inventory. Needs a stale recommendation to fail safely, even after the shopper has reviewed it.

## Release contract

1. Serve the storefront at the root of a local HTTP origin. Use [products.json](products.json) unchanged as the starting data. Prices are whole USD before tax. Use “In stock” or “Sold out” as visible status labels. One unit per preview. Reset all state between independent runs.
2. Offer ordinary labeled controls for switch type, layout and an inclusive maximum price. Display names, IDs, dollar prices, switch types, layouts and stock. Keep sold-out items visible in the catalog and exclude them from available matches. “Quiet” means silent. Sort by price then ID. A missing filter means unrestricted. Zero is a valid budget. Reject negative, fractional or nonnumeric limits.
3. Give each item a stable path such as `/products/K01`. Use the uppercase ID in the path. Link to it from the catalog. Display title, ID, price, layout, switch and availability on that page. Allow the shopper to clear filters and return. A sold-out detail page still exists.
4. By phase 02 support HTML and Markdown at the same detail URL. HTML is the default for an ordinary browser or wildcard. Support an explicit Markdown request. Declare the response type and vary caches by Accept. Document how you handle weighted preferences and unsupported formats.
5. By phase 03 return 404 for `/old/lagoon`, with useful links to `/products/K01` and `/llms.txt`. The latter is a short optional index linking to the catalog and K01. Leave normal navigation intact.
6. By phase 07 provide a local review and cart. Display the exact item, quantity and price. Preview never changes the cart. Cancel leaves it untouched. A separate approval commits at most once after rechecking current state. Rehearse a stock change with a temporary copy or injected fixture. Keep an observable cart history for tests.
7. By phase 08 withdraw catalog tools outside the catalog view. The UI remains usable if tools are missing, rejected or never selected.

## Boundaries

Keep it local. Use fictional shoppers and no real credentials, payment, email or fulfillment. No need for a live LLM to test your handlers. Describe the trust limits of a browser-only prototype. Never label a visible click as proof of human identity. For a production design specify which checks belong to a trusted service.

## Done

Deliver a reproducible build under [workspace](../workspace/README.md), a decision and experiment record per completed phase, test commands, raw observations and a [release recommendation](../templates/release.md). A recommendation to keep the ordinary UI can earn full credit. Explain what you would need to observe to change your mind.
