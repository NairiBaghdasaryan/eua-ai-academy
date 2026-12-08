# Custom domain: eua.academy

The live site is published from the **`gh-pages`** branch on GitHub Pages. The repo includes a `CNAME` file so GitHub serves the site at **https://eua.academy**.

## 1. GitHub (one time)

1. Open [eua-ai-academy](https://github.com/NairiBaghdasaryan/eua-ai-academy) → **Settings** → **Pages**.
2. Confirm **Source**: Deploy from branch **`gh-pages`** / **`/ (root)`**.
3. Under **Custom domain**, enter `eua.academy` and **Save**.
4. Wait until DNS checks pass, then enable **Enforce HTTPS**.

Optional: add `www.eua.academy` as a second custom domain in the same panel after DNS for `www` is set (step 2 below).

## 2. DNS at your domain registrar

Use the registrar where **eua.academy** was purchased (e.g. Namecheap, Cloudflare, AWS Route 53).

### Namecheap (step by step)

1. Sign in at [namecheap.com](https://www.namecheap.com) → **Domain List** → **Manage** next to **eua.academy**.
2. Open the **Advanced DNS** tab.
3. In **HOST RECORDS**, remove or edit anything that blocks GitHub:
   - Delete **URL Redirect** rows for `@` or `www` (parking / “redirect to www”) if present.
   - Delete old **A** / **CNAME** for `@` or `www` that point somewhere else (unless you use them for email only — see below).
4. Add **four A records** for the apex (click **Add New Record** for each):

   | Type | Host | Value | TTL |
   |------|------|--------|-----|
   | A Record | `@` | `185.199.108.153` | Automatic |
   | A Record | `@` | `185.199.109.153` | Automatic |
   | A Record | `@` | `185.199.110.153` | Automatic |
   | A Record | `@` | `185.199.111.153` | Automatic |

   In Namecheap, **Host** is literally `@` for the bare domain `eua.academy`.

5. *(Optional)* **www** → GitHub: one **CNAME Record**:

   | Type | Host | Value | TTL |
   |------|------|--------|-----|
   | CNAME Record | `www` | `nairibaghdasaryan.github.io.` | Automatic |

   Trailing dot on the target is fine; Namecheap often adds it automatically.

6. Click the green **checkmark** to save each record. Changes usually propagate within **5–30 minutes** (sometimes up to a few hours).

7. **Nameservers:** leave **Namecheap BasicDNS** (or PremiumDNS) unless you moved DNS to Cloudflare; GitHub works with Namecheap DNS.

8. **Email:** if you later add **MX** records for `@eua.academy` mail, keep the four **A** records above; MX does not replace them.

9. Return to GitHub **Settings → Pages**, enter `eua.academy`, wait for “DNS check successful”, then **Enforce HTTPS**.

### Apex: `eua.academy` (required)

| Type | Host / name | Value |
|------|-------------|--------|
| **A** | `@` (or blank) | `185.199.108.153` |
| **A** | `@` | `185.199.109.153` |
| **A** | `@` | `185.199.110.153` |
| **A** | `@` | `185.199.111.153` |

(GitHub’s current Pages apex A records — verify in [GitHub Docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain) if these change.)

### Optional: `www.eua.academy`

| Type | Host | Value |
|------|------|--------|
| **CNAME** | `www` | `nairibaghdasaryan.github.io` |

Propagation often takes from a few minutes up to 48 hours.

## 3. After DNS works

- Open **https://eua.academy** — homepage and course links should load from the site root (not `/eua-ai-academy/`).
- Old URL `https://nairibaghdasaryan.github.io/eua-ai-academy/` may still work as a redirect depending on GitHub; prefer sharing **https://eua.academy**.
- Social preview tags on the homepage use `https://eua.academy` in `landing/index.html`.

## 4. If something fails

- **“Domain’s DNS record could not be retrieved”** — A records not visible yet; wait or confirm registrar.
- **Certificate / HTTPS** — only after DNS is correct; retry **Enforce HTTPS** in Pages settings.
- **404 on custom domain** — ensure latest deploy copied `CNAME` to the **root** of `gh-pages`, not only under `landing/`.

## Email

`CNAME`/`A` records for the website do not provide `@eua.academy` email. Configure **MX** separately with your mail provider if needed.