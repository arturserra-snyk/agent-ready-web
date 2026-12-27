# Is the shorter response still correct? · Choose a design

An HTTP reader consumes navigation, recommendations and repeated labels. Give it a compact alternative without losing the qualifier that prevents a bad purchase.

| Alternative | What you gain | Cost or failure to look for |
|---|---|---|
| Convert rendered HTML | Quick coverage of existing pages | Layout wrappers can break tables and links |
| Serialize the product model | Preserves field boundaries and stable links | Requires explicit formatting for every field |
| Extract on the client | No origin changes | Each client still fetches the original response |

**Decision question** · Should content be simplified at the origin or at consumption time? Which failure costs more than a few extra bytes?

**Before coding** · Predict the byte reduction and number of product facts preserved. Run `npm run probe -- 02 http://127.0.0.1:3000`. Compare both decoded bodies for K01 and K03 in both request orders. If counting tokens, name the tokenizer.

Record the leading alternative and its strongest objection in [your decision record](../../templates/decision.md). You may combine designs if you isolate the variable you intend to test.

[Next · Build](prompts.md)
