# Impulse Website

This repository contains the public product website for
[Impulse](https://github.com/impulse-proxy/impulse), an open-source reverse
proxy and edge runtime. Pingora HTTP/1.1 and HTTP/2 are the production ingress
path, while HTTP/3 remains experimental. The site introduces the product,
communicates its current maturity, and directs readers to the documentation and
source repository.

The canonical production origin is <https://impulse-proxy.github.io/>. Product
documentation is published separately at <https://impulse-proxy.github.io/docs/>.

## Repository Boundaries

The Impulse project is split across three repositories:

| Repository | Responsibility |
| --- | --- |
| [`impulse-proxy/impulse-proxy.github.io`](https://github.com/impulse-proxy/impulse-proxy.github.io) | Product homepage, positioning, navigation, and web metadata |
| [`impulse-proxy/docs`](https://github.com/impulse-proxy/docs) | Installation, configuration, architecture, operations, and reference documentation |
| [`impulse-proxy/impulse`](https://github.com/impulse-proxy/impulse) | Runtime source, tests, packaging, release notes, and contribution workflow |

Keep detailed configuration contracts, operational procedures, and protocol
support tables out of this repository. Summarize those topics here and link to
their canonical documentation instead.

## Content Authority

Website copy must remain consistent with the following sources:

| Subject | Authoritative source |
| --- | --- |
| Implemented runtime behavior | Current source and tests in `impulse-proxy/impulse` |
| Configuration, Control API, metrics, and operational behavior | Runtime source and configuration in `impulse-proxy/impulse`; use `impulse-proxy/docs` as a public reference after checking it matches the current runtime |
| Maturity, protocol support, and limitations | Runtime README and current source in `impulse-proxy/impulse` |
| Released changes | [GitHub releases](https://github.com/impulse-proxy/impulse/releases) and the runtime changelog |
| Website URLs, maturity label, and shared product description | [`lib/site-config.ts`](lib/site-config.ts) |

The website is not an independent source of product behavior. Before adding or
changing a technical claim, verify it against the runtime and its canonical
documentation. Prefer precise capability descriptions over absolute marketing
claims.

## Local Environment

The site uses Next.js, React, TypeScript, and Tailwind CSS. Development requires:

- Node.js 20.9 or newer, as required by the checked-in Next.js version
- npm, using the committed `package-lock.json`

No environment variables are currently required for local development or the
public page.

Install the locked dependencies:

```bash
npm ci
```

Start the local development server:

```bash
npm run dev
```

The default local URL is <http://localhost:3000>.

Available verification commands are:

```bash
npm run lint
npm run build
```

## Project Structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Homepage content and product diagrams |
| `app/layout.tsx` | Root layout and canonical social metadata |
| `components/` | Shared page components |
| `lib/site-config.ts` | Canonical website URL, maturity, description, and external links |

## Updating Links, Maturity, and Claims

Use these rules when product information changes:

1. Update shared URLs, the maturity label, or the canonical product description
   in `lib/site-config.ts`. These values also feed page metadata and homepage copy.
2. Prefer version-neutral release and installation links. Link to the releases
   page instead of embedding a release number in a URL.
3. Update maturity statements from the runtime README and keep the homepage
   qualifier, shared site configuration, and page metadata consistent. Treat
   versioned documentation status pages as supporting references only after
   confirming they match the current runtime.
4. Check every capability claim against the current runtime branch and the
   corresponding documentation reference. State partial-support boundaries or
   link directly to them.
5. When a documentation route changes, update `lib/site-config.ts` and search
   the whole repository for direct copies of the old route.
6. Keep sample configuration aligned with the current schema and use clearly
   local or placeholder values rather than production-looking credentials,
   addresses, or telemetry.

## Project Status and License

Impulse is Beta software intended for controlled production rollout. Review the
[current runtime capabilities and status](https://github.com/impulse-proxy/impulse/blob/master/README.md)
before presenting it as suitable for a deployment.

The Impulse runtime is distributed under the
[Apache License 2.0](https://github.com/impulse-proxy/impulse/blob/master/LICENSE.md).
