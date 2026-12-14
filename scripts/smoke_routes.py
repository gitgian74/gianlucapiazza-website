import json
import os
import time
import urllib.request
from pathlib import Path
import subprocess

from playwright.sync_api import sync_playwright


# SMOKE_PORT lets worktrees/CI test their own dev server instead of silently
# reusing a vite instance started from another checkout on the default port.
BASE_URL = f"http://127.0.0.1:{os.environ.get('SMOKE_PORT', '5173')}"
ROOT = Path(__file__).resolve().parents[1]
LOG_DIR = ROOT / ".openclaw"
LOG_FILE = LOG_DIR / "vite-dev.log"
STATIC_ROUTES = [
    "/",
    "/about",
    "/services",
    "/projects",
    "/contact",
    # Pagina FAQ (blocco 4): stesso slug nelle due lingue.
    "/faq",
    "/en/faq",
    # Pagine servizio (blocco 2): slug diversi per lingua, entrambe le URL.
    "/services/canale-di-vendita-usa",
    "/en/services/us-sales-channel",
    "/services/sede-produttiva-usa",
    "/en/services/us-production-site",
    "/services/ufficio-commerciale-usa",
    "/en/services/us-commercial-office",
    "/services/eventi-usa",
    "/en/services/us-events",
    # Blocco 9: stesso slug nelle due lingue.
    "/services/project-management-contract-furniture",
    "/en/services/project-management-contract-furniture",
    "/ricerca-distributori-usa",
    "/us-retail-partnerships",
    "/buyer-readiness-usa",
    "/food-beverage-usa",
    "/moda-design-usa",
    "/agente-vs-distributore-usa",
    "/privacy",
    "/missing-route",
]


def market_routes() -> list[str]:
    """Derive the market area routes (blocco 3) from MARKET_AREAS in siteLinks.js.

    Slug diversi per lingua (/mercati/florida ↔ /en/markets/florida): si
    provano entrambe le URL di ogni area.
    """
    module_url = (ROOT / "src/lib/siteLinks.js").as_uri()
    script = (
        f"import('{module_url}').then(m => "
        "console.log(JSON.stringify(m.MARKET_AREAS.flatMap(a => [a.it, a.en]))))"
    )
    result = subprocess.run(
        ["node", "-e", script], cwd=ROOT, capture_output=True, text=True, check=True
    )
    routes = json.loads(result.stdout.strip())
    assert len(routes) == 12, "MARKET_AREAS must produce 6 areas x 2 languages"
    return routes


ROUTES = STATIC_ROUTES + market_routes()


def wait_for_server(timeout=30):
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            urllib.request.urlopen(BASE_URL, timeout=1)
            return
        except Exception:
            time.sleep(0.5)
    raise RuntimeError("Vite server did not start in time")


def tail_log(lines=40):
    if not LOG_FILE.exists():
        return "(no vite log output captured)"
    content = LOG_FILE.read_text(encoding="utf-8", errors="replace").splitlines()
    return "\n".join(content[-lines:])


def main():
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    subprocess.run(["python3", "scripts/dev_server_guard.py"], cwd=ROOT, check=True)

    try:
        wait_for_server()
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            for viewport in ({"width": 1440, "height": 1000}, {"width": 390, "height": 844}):
                page = browser.new_page(viewport=viewport)
                for route in ROUTES:
                    page.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                    assert page.title(), f"Missing title on {route}"
                    assert page.locator("h1").count() >= 1, f"Missing h1 on {route}"
                page.close()

            page = browser.new_page()
            page.goto(f"{BASE_URL}/", wait_until="networkidle")
            assert page.evaluate("localStorage.getItem('cookieConsent')") is None
            page.wait_for_selector("text=/Accetta tutto|Accept all/", timeout=3000)
            browser.close()
    except Exception:
        print(tail_log(), flush=True)
        raise


if __name__ == "__main__":
    main()
