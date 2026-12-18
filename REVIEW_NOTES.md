# Review Notes (recheck, 2026-12-17)

This replaces the earlier `REVIEW_NOTES.md` (the old copy is in `../cybr201_book-post2-OLD/`). It covers three things:

1. the recheck of your edits, with the problems found and fixed;
2. the items from the first review that are still open (all optional, or your call);
3. a short summary of what has been resolved.

Current state: the `.md`, `.ipynb`, and `.sage` files are in sync for every chapter. `jupyter-book build --html` gives no warnings (apart from the harmless jupytext `encoding`/`default_lexer` frontmatter notices), and every math node renders. Nothing is committed.

---

## Before publishing

1. Rebuild with `BASE_URL=/pcimc2` (the test builds were made without it).
2. Open the NSA press-release link (Ch. 6 and Ch. 16) in a browser. The site returns 403 to automated requests, so I couldn't confirm it.
3. If you haven't re-run them since the first pass, consider re-running Ch. 1 (substring-count fix) and Ch. 12 (`naive_factor` loop fix). Their stored outputs may still come from the old code. Ch. 17 has been re-run, and its FIPS-197 check returns `True`.

---

## 1. Recheck of your edits: problems found and fixed

I compared each chapter against the state after the first fix pass and read every line you added or changed. I also spell-checked the added text, ran the changed code in Sage, rebuilt the book, and checked the new links. Everything below is **already fixed** and synced with jupytext.

### Configuration
- `myst.yml`: `copyright: '2025'` had ended up inside the comment on the `headings: true` line, so it was no longer set. It is back on its own line. I also removed the stray blank line after `project:`.

### Sync
- Ch. 5, 6, and 18 had `.md` edits that weren't in the `.ipynb`, and the book builds from the notebooks. Because of this:
  - the build warned that `#sec-base` (linked from Ch. 17) had no target;
  - the new Ch. 6 Man-in-the-Middle section was missing.

  These files are now synced.

### Errors
- **Ch. 15:**
  - `$2^{3072$` was missing its `}`, and the math failed to render.
  - Nonce-reuse attack: `S_2 - S_2 =` → `S_2 - S_2' =`. The rest of your new derivation checks out: $k = (D-D')/(S_2-S_2')$ and $a = (S_2k - D)/S_1 = (DS_2'-D'S_2)/(S_1(S_2-S_2'))$.
  - RSA example: `d = xgcd(...)[1] % N` changed back to `% ((p - 1) * (q - 1))`. Reducing mod $N$ only worked here because the Bézout coefficient happened to be positive. The output (121087) is unchanged.
- **Ch. 6:** the `{eval}` value of $A$ showed 146086, but the cell above it outputs 144848. It was probably evaluated after the later ElGamal cell that redefines `A`. I set the stored value to 144848. If you re-render that cell in JupyterLab, do it right after running the cells above it.
- **Ch. 7:** "Since $1 \leq x < N$" changed back to "$0 \leq x < N$" ($x = 0$ when $h = 1$).

### Consistency
- **Ch. 6:** the conversion functions now use base 27, but the text still said base 26 in the intro sentence, both docstrings, and "Encrypting Large Numbers". The "Smaller Base" note "(We could work in base 27 … but let's keep it simple here)" also contradicted the switch.
  - All updated to base 27; that note now says base 27 comes later.
  - Removed the unused `res = ""` in `number2string`.
  - Reworded the sod/soda sentence.
  - I ran the new functions in Sage: they round-trip, and they give exactly the stored outputs.
- **Ch. 8:** the proof switched from $n$ to $k$, but "illustrate the proof with $n=4$ … for all $n$" didn't. It now uses $k$.
- **Ch. 14, 15:** `\Z` → `\mathbb{Z}`. KaTeX accepts `\Z`, but MathJax in JupyterLab doesn't, and the rest of the book uses `\mathbb{Z}`.
- **Ch. 16:** NAF note now says "adjacent nonzero digits", since $-1$ digits count too.

### Typos and grammar
- **Ch. 1:** "Substitutoin", "ouptut" (this one had come back), "very easy to be decoded", "substitution Cipher".
- **Ch. 3:**
  - "reach a primes"
  - "would already been crossed out"
  - "specially"
  - "say w$N$ primes"
  - "result into"
  - "a two divisions"
- **Ch. 6:** "usally".
- **Ch. 9:** "do no accumulate".
- **Ch. 10:** "The RSA is deterministic", "a guess to what", "matches the $m'$".
- **Ch. 13:** "Square Roots Module $m$" (now plain "Square Roots Modulo m", like your titles), "need to computer", "the $a$ has no square root".
- **Ch. 15:** "have a trusted party to sign", "reply on it", "one my forge valid pair".
- **Ch. 16:**
  - The Update-box sentence had become "This at least partly motivate to advances in AI … in a pace"; I restored it.
  - Removed a duplicated "in practice".
- **Ch. 18:** stray "1)" after the Quadratic Reciprocity item.

### Verified correct
- **Ch. 3:**
  - The new division counts (18 vs 14, and two divisions for $\gcd(10^6, 2\cdot 10^6)$).
  - `a + 4*b` = −34.
  - The $p^2$ sieve start (`p^2` is fine in Sage cells).
  - Euclid's proof.
- **Ch. 4:** the $\gcd$ well-definedness remark.
- **Ch. 5:** $3^3 = 5$ in $\mathbb{Z}/11\mathbb{Z}$.
- **Ch. 6:** sod/soda = 2410 (the quotes render fine).
- **Ch. 12:** $\psi(30,5) = 18$.
- **Ch. 14:** the index-calculus argument ($q \nmid x$, $x, y$ even, $\log_{g_1}(h) = x'y$).
- **Ch. 17:** the FIPS-197 test.
- **Labels and links:** all new labels and cross-references resolve: `subs_cipher`, `sec-ea`, `sec-base`, `ssec-mitm`, `ch-digsig`, `ch-aes`, `sec-ecdh`, `pr-numb_roots`, `pr-legendre-mult`, `al-sieve-b-smooth`. The new external links resolve too: CoCalc, Magma, the RFCs, Overleaf, the FIPS PDF, and Schnorr.

---

## 2. Still open

These are left from the first review and weren't addressed. Most are suggestions; the **bold** ones are factual and worth a look.

### Decisions
- **Ch. 0:** the book URL is still `https://luisfinotti.org/pcimc/`. Change it to `/pcimc2/` if that is now the permanent address.
- **Ch. 14:** `14-Quad_Sieve_Index_Calc-OLD.md` is still in the book folder (not in the TOC). Delete it or move it out.
- **Ch. 12:** `!inxi --system --cpu --memory` prints your machine's hardware in the published book. This is harmless, but intentional?
- **Ch. 16:** "Elliptic curve cryptography is not very commonly used in practice." ECDSA and EdDSA (TLS, SSH, Bitcoin) are very widely used, so perhaps you mean elliptic-curve *encryption* (ElGamal / Menezes–Vanstone).

### Factual / mathematical
- **Ch. 7, about L142:** "over $2 \cdot 10^{293}$ millennia". With your assumptions (1 ns per operation, $N \approx 2^{2046}$) I get about $3 \cdot 10^{291}$ millennia in total. The point still stands, but the number looks overstated.
- **Ch. 10:** the theorem is called "Euler's Formula" (heading and `prf:theorem`). That name normally means $e^{i\theta} = \cos\theta + i\sin\theta$. The exponent $\operatorname{lcm}(p-1, q-1)$ is Carmichael's $\lambda(N)$.
- **Ch. 15, remark 3:** "Since $q \mid (p-1)$, we have that $q \nmid p$". This is true, but simply because $p$ is a prime different from $q$.
- **Ch. 15, remark 1:** the new sizes are fine. You could add that FIPS 186-5 (2023) withdrew DSA for generating new signatures (ECDSA/EdDSA remain), which leads nicely into Ch. 16.
- **Ch. 16, L39:** "not all elliptic curves can be given by an equation of the form…". Say when: over fields of characteristic 2 or 3 (a forward reference to where you discuss it later).

### Suggestions (optional)
- **Ch. 1:**
  - Kerckhoffs's principle.
  - Vigenère / one-time pad as the next historical step.
  - The re-sort after `most_common` is redundant (harmless).
- **Ch. 4:** mention `power_mod(a, k, m)` / `pow(a, k, m)` next to `inverse_mod`.
- **Ch. 6:**
  - The first "Update (December 2026)" box still has no source.
  - The ASCII table duplicates Ch. 1 (`tb-ascii-2`); you could reference `tb-ascii` instead.
  - The post-quantum paragraph could mention NIST's August 2024 standards (ML-KEM, ML-DSA, SLH-DSA; FIPS 203/204/205) and that hybrid X25519+ML-KEM is already deployed in browsers.
  - Mention hybrid encryption (public key used only to send an AES key).
- **Ch. 7:** Pollard's $\rho$ (same time as BSGS, almost no memory, which fits your new Memory Usage section); Shoup's generic lower bound.
- **Ch. 8:** `.copy()` is a shallow copy (`copy.deepcopy` for nested lists); CRT speed-up for RSA decryption.
- **Ch. 10:** at least 3072-bit $N$ for use beyond 2030 (NIST); a sentence on $e = 3$ pitfalls (Håstad).
- **Ch. 11:** AKS (2002) and ECPP.
- **Ch. 13:** your new "Square Roots Modulo m" section could mention that for $m = pq$ this is as hard as factoring (the Rabin cryptosystem).
- **Ch. 14:** name elliptic curves as the main example of groups without index calculus.
- **Ch. 15:**
  - Name broken hashes (MD5, SHA-1, with real meaningful collisions) next to SHA-2/SHA-3.
  - Note that the ephemeral-key caution also applies to ElGamal signatures.
  - Mention Pollard's $\rho$.
- **Ch. 16:**
  - Name the special-curve attacks (MOV for supersingular curves, Smart's for anomalous ones).
  - A caution that Menezes–Vanstone isn't used in practice (known-plaintext weakness, malleable; ECIES is used instead).
  - The size comparison ("4 elements of $\mathbb{F}_p$ for a plaintext of 1").
- **Ch. 17:**
  - Rijndael selected in 2000, FIPS 197 in 2001.
  - Modes of operation (ECB penguin; CBC/CTR/GCM).
  - State the byte-order convention (`"little"`) used in the FIPS test.
- **Ch. 18:** Homework 8 problem 4 is a building block of problem 3; consider reordering if the notebook allows.

---

## 3. Resolved since the first review

For the record, these first-review items are now done, by you or in the fix passes:

- **Build and notebooks:**
  - Missing code outputs (stale theme).
  - LaTeX removed from page titles.
  - Kernel names unified (SageMath 10.9).
  - Ch. 17 field fixed (`modulus=f`), re-run, and FIPS-197 test added.
  - Ch. 6 `{eval}` values refreshed.
  - Chapter/section numbering added.
- **Ch. 1, 6:** Caesar (shift) vs substitution cipher separated and renamed throughout.
- **Ch. 3:** `a + 4*b` cell, corrected division counts, $p^2$ sieve start, infinitely many primes.
- **Ch. 4:** $\gcd(a, m)$ well-defined remark.
- **Ch. 5:** missing $3^3$ cell.
- **Ch. 6:**
  - Table label added.
  - MITM section (moved from Ch. 10).
  - RFC 3526/7919 note.
  - "both methods" made explicit.
  - Trailing-"a" bug fixed with base 27.
  - ElGamal key ranges use $|g|$.
- **Ch. 7, 9:** memory-usage discussion; "operations" wording; $e \geq 1$; $\mathbb{Z}/m\mathbb{Z}$ of order $N$.
- **Ch. 8:** $n$/$k$ consistency in Generalized Bézout.
- **Ch. 10:** converse of the proposition handled for non-units; deterministic RSA / OAEP paragraph.
- **Ch. 11:** new motivation; $N$ renamed to $a$.
- **Ch. 12:** Pollard $p-1$ handles $d = N$; 1 counted as $B$-smooth, $\psi(30,5) = 18$.
- **Ch. 13:** `pr-legendre-mult` label; label on the number-of-roots proposition; Tonelli–Shanks math indented; square roots modulo $m$ section.
- **Ch. 14:** `al-sieve-b-smooth` label; corrected index-calculus change of base (now done modulo $q$); $p-1$ remark replaced.
- **Ch. 15:**
  - PKI sentence.
  - Collision resistance.
  - Hash item 4 caveat.
  - Forgery without hashing.
  - "Setup" wording.
  - DSA sizes.
  - Corrected nonce-reuse attack.
  - $D$ is a hash.
  - `ch-digsig` label.
- **Ch. 16:**
  - Abelian group "with similar properties".
  - Single point when $x_0^3 + ax_0 + b = 0$.
  - $\sqrt{q}$ cost.
  - NAF name.
  - ECDH/AES box rewritten.
  - Schnorr/Taproot note.
  - Shor's algorithm.
  - Confusing update box removed.
- **Ch. 18:** Homework 2 and 8 problem order.
- **Ch. 2:** "I" vs "we" made consistent: "we" when the reader works along (L158, 1094, 1153, 2594–2606, 2776, 3111); "I" kept only for the author's own voice (L84, 114, 3515, 3548).
