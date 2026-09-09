## API vs SSR

API-driven architectures (typically Client-Side Rendering / CSR) and Server-Side Rendering (SSR) comes down to where the HTML is assembled and what data crosses the wire.

In an API model, the server sends raw data (usually JSON) and the browser builds the DOM; in SSR, the server executes rendering logic and sends fully assembled HTML to the client.

### PI-First (CSR / SPA):

- The browser requests a page and receives a minimal HTML shell `<div id="root"></div>` and JavaScript bundles.

- The browser executes the JavaScript, which calls backend APIs (REST, GraphQL, gRPC-web) to fetch raw data.

- The browser generates the DOM elements dynamically and mounts them.

### Server-Side Rendering (SSR):

- The browser requests a page URL.

- The server receives the request, queries databases or backend APIs directly, and renders the component tree into an HTML string.

- The fully formed HTML is sent to the client and rendered immediately.

- Client-side JavaScript downloads and "hydrates" the DOM to make buttons and forms interactive.

## When to Choose Which

### Choose API + CSR When:

- You are building authenticated dashboards, internal tools, SaaS portals, or complex web applications where SEO is irrelevant.

- You need a unified backend that feeds mobile native apps (iOS/Android), desktop apps, and web clients simultaneously.

- You want to offload compute costs to the client device and host the web frontend on static CDN edge storage (e.g., S3 + CloudFront).

### Choose SSR When:

- SEO, discoverability, and social sharing previews (Open Graph tags) are core business requirements (e.g., e-commerce, blogs, public marketplaces).

- Fast initial load on low-power mobile devices or slow networks is critical.

- You want to keep database credentials or third-party secret tokens strictly on the server layer without exposing them to browser network tabs.
