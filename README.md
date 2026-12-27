# The dawn of the agent-ready web

**Can an agent find a quiet keyboard for $100 and stop before adding it to the cart?**

Build the answer into a tiny shop. Start with an ordinary form, expose a search tool, then let an agent prepare a cart item for a customer to review. The inventory includes a cheaper keyboard that’s sold out.

[Start the workshop](docs/workshop.md) · [Read the 20-page field guide](guide.pdf) · [Explore WebMCP and WebML](docs/community.md)

### Follow the Snyk search example

Open the resource library below. Search for **AI** in UI only, HTML tool and JavaScript tool modes. Look for three matching links. Compare the visible list with the returned URLs and check the path label. A local preview alone proves nothing about agent selection.

The deck calls the tool `search_snyk_resources`. This lab uses a fixed collection of cheat sheets, `find_guides_form` for HTML and `search_resources` for JavaScript. For a live filter, try the [shop experiment on main](https://github.com/arturserra-snyk/agent-ready-web/blob/main/phases/05-webmcp/experiments.md). See [Vercel’s WebMCP walkthrough](https://vercel.com/blog/making-the-web-agent-native-with-webmcp) for the browser API and examples.

## Run locally

Use Node.js 20 or newer. From the extracted repository folder, run these two commands. No dependencies, accounts or API keys are required.

~~~sh
npm test
npm start
~~~

Open the pages below while the server is running. Stop it with Ctrl+C. If port 4173 is taken, use `PORT=4174 npm start` in Bash or zsh and replace the port in the links.

| Open locally | What to try | Source |
|---|---|---|
| [Starter shop](http://127.0.0.1:4173/shop/) | Set Silent and $100. Review Lagoon 65. | [Your starting file](shop/starter.mjs) |
| [Finished shop](http://127.0.0.1:4173/shop/?solution) | Inspect two page tools in a compatible browser client. | [Reference implementation](shop/solution.mjs) |
| [Resource library](http://127.0.0.1:4173/) | Compare ordinary search, an annotated form and a JavaScript tool. | [Snyk lab and HTTP exercises](library.md) |

## Pick a path

- **Five minutes.** Use the starter by hand. Compare the same task in the finished shop. Both use the same [catalog](shop/catalog.mjs) and [view](shop/view.mjs). Only the tool adapter changes.
- **One workshop.** Follow the [copyable coding-agent prompts](docs/workshop.md). Check each change against the fixture and run the [contract tests](shop/shop.test.mjs).
- **Your application.** Read pages 10–13 of the [PDF](guide.pdf) for architecture and code. Use pages 15–17 to decide where to stop, then save a copy of the worksheet on page 19. Page 20 checks the resource library.

The store runs in a regular browser. Native tool discovery requires a compatible browser and agent. “Two tools registered” means the browser accepted registration. Only the client trace shows which path the agent used. The tests simulate registration. They cannot establish browser support or agent preference.

All products are fictional. The cart lives in memory until reload. No checkout, payment or email is connected.
