# Security Headers Configuration

This document outlines recommended security headers for the personal website. Configure these based on your hosting platform.

## Recommended Headers

### Content-Security-Policy (CSP)

Restricts which resources can be loaded and executed.

**For single-file HTML (minimal CSP):**
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://plausible.io; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://formspree.io https://plausible.io; frame-ancestors 'none';
```

**For Next.js (stricter CSP):**
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://plausible.io; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://formspree.io https://plausible.io; frame-ancestors 'none';
```

**Explanation:**
- `default-src 'self'`: Only allow resources from same origin
- `script-src`: Allow inline scripts (needed for single-file) or 'unsafe-eval' (Next.js)
- `style-src 'unsafe-inline'`: Allow inline styles (single-file) or CSS-in-JS (Next.js)
- `img-src`: Allow images from self, data URIs, and HTTPS
- `connect-src`: Allow API calls to Formspree and analytics
- `frame-ancestors 'none'`: Prevent clickjacking

### X-Content-Type-Options

Prevents MIME type sniffing.

```
X-Content-Type-Options: nosniff
```

### X-Frame-Options

Prevents clickjacking attacks.

```
X-Frame-Options: DENY
```

Or if you need to embed in iframes (not recommended for personal site):
```
X-Frame-Options: SAMEORIGIN
```

### Referrer-Policy

Controls referrer information sent with requests.

```
Referrer-Policy: strict-origin-when-cross-origin
```

**Options:**
- `no-referrer`: Never send referrer
- `same-origin`: Only send for same-origin requests
- `strict-origin-when-cross-origin`: Send full URL for same-origin, origin only for cross-origin HTTPS
- `no-referrer-when-downgrade`: Default browser behavior

### Strict-Transport-Security (HSTS)

Forces HTTPS connections (only use if site is HTTPS-only).

```
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

**Warning:** Only enable if you're committed to HTTPS forever. Once set, browsers will force HTTPS for the specified duration.

### Permissions-Policy (formerly Feature-Policy)

Controls browser features and APIs.

```
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

For a personal website, you likely don't need most features:
```
Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()
```

## Platform-Specific Configuration

### Netlify

Create `netlify.toml` in project root:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline' https://plausible.io; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://formspree.io https://plausible.io; frame-ancestors 'none';"

[[headers]]
  for = "/*.html"
  [headers.values]
    Content-Type = "text/html; charset=utf-8"

[[headers]]
  for = "/*.css"
  [headers.values]
    Content-Type = "text/css; charset=utf-8"

[[headers]]
  for = "/*.js"
  [headers.values]
    Content-Type = "application/javascript; charset=utf-8"
```

### Vercel

Create `vercel.json` in project root:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline' https://plausible.io; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://formspree.io https://plausible.io; frame-ancestors 'none';"
        }
      ]
    }
  ]
}
```

### GitHub Pages

GitHub Pages doesn't support custom headers directly. Options:

1. **Use Cloudflare** (free) in front of GitHub Pages:
   - Add site to Cloudflare
   - Configure headers in Cloudflare dashboard: Security → Page Rules or Transform Rules

2. **Use a proxy/CDN** that supports headers

3. **Migrate to Netlify/Vercel** (recommended for header control)

### Apache (.htaccess)

If hosting on Apache:

```apache
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "DENY"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  Header set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://plausible.io; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://formspree.io https://plausible.io; frame-ancestors 'none';"
</IfModule>
```

### Nginx

If hosting on Nginx:

```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://plausible.io; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://formspree.io https://plausible.io; frame-ancestors 'none';" always;
```

## Testing Headers

### Browser DevTools
1. Open Network tab
2. Reload page
3. Click on document request
4. Check "Response Headers" section

### Online Tools
- [SecurityHeaders.com](https://securityheaders.com/) - Test your site
- [Mozilla Observatory](https://observatory.mozilla.org/) - Security scan

### Command Line
```bash
curl -I https://yourdomain.com
```

## CSP Violation Reporting

To receive reports of CSP violations (optional):

```
Content-Security-Policy: ...; report-uri https://your-endpoint.com/csp-report;
```

Or use `report-to` directive (newer, requires Reporting API support).

## Notes

- **CSP and inline styles/scripts**: Single-file HTML requires `'unsafe-inline'` for styles and scripts. This is acceptable for a personal site but reduces security. Consider migrating to Next.js for stricter CSP.
- **Testing**: Always test headers in staging before production. Misconfigured CSP can break your site.
- **Gradual rollout**: Start with report-only mode: `Content-Security-Policy-Report-Only` to catch issues before enforcing.

## References

- [MDN: Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [OWASP: Secure Headers](https://owasp.org/www-project-secure-headers/)
- [SecurityHeaders.com](https://securityheaders.com/)

