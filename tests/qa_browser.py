import subprocess, time, sys, os, socket
from playwright.sync_api import sync_playwright

def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]

PORT = free_port()
ROOT = r"C:\Users\camka\OneDrive\Desktop\MaiAnh"
SHOT_DIR = r"C:\Users\camka\.gemini\antigravity\brain\142e3f24-9e0f-4dc8-946e-8c62fea58633\scratch\qa_shots_v2"
os.makedirs(SHOT_DIR, exist_ok=True)

srv = subprocess.Popen(
    [sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"],
    cwd=ROOT,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL
)
time.sleep(1.0)

errors = []
try:
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel="chrome")
        except Exception:
            browser = p.chromium.launch(channel="msedge")

        page = browser.new_page(viewport={"width": 1440, "height": 900})
        page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE {m.type}: {m.text}") if m.type == "error" else None)

        page.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="networkidle")
        page.wait_for_timeout(450)

        broken_imgs = page.evaluate("""() => {
            return Array.from(document.querySelectorAll('img')).map(img => ({
                src: img.getAttribute('src'),
                complete: img.complete,
                naturalWidth: img.naturalWidth
            })).filter(i => !i.complete || i.naturalWidth === 0);
        }""")
        assert len(broken_imgs) == 0, f"Broken images: {broken_imgs}"
        assert not page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth"), "Desktop overflow!"
        page.screenshot(path=os.path.join(SHOT_DIR, "desktop_light.png"), full_page=False)

        # Search filter in header
        page.fill("#header-search-input", "IELTS")
        page.wait_for_timeout(150)
        assert page.locator("#product-grid .product-card").count() == 1
        page.fill("#header-search-input", "")
        page.wait_for_timeout(150)
        assert page.locator("#product-grid .product-card").count() == 12

        # Open detail modal + negotiation chat + add to cart
        page.locator("#product-grid .product-card").first.locator('h3[data-action="open-detail"]').click()
        page.wait_for_timeout(250)
        page.locator("#detail-modal [data-quick-offer]").first.click()
        page.wait_for_timeout(200)
        assert page.locator("#seller-chat-log > div").count() >= 3
        page.locator("#detail-modal [data-action='add-cart']").click()
        page.wait_for_timeout(200)
        page.locator("#detail-modal [data-close-overlay]").click()

        # Compare bar + modal
        cards = page.locator("#product-grid .product-card")
        cards.nth(0).locator('[data-action="toggle-compare"]').click()
        cards.nth(1).locator('[data-action="toggle-compare"]').click()
        page.click("#open-compare-btn")
        page.wait_for_timeout(200)
        assert page.locator("#compare-modal.is-open").count() == 1
        page.locator("#compare-modal [data-close-overlay]").click()

        # Intermediary Checkout with Shipping Partner (Ahamove)
        page.click("#open-cart-btn")
        page.wait_for_timeout(250)
        page.select_option("#chk-ship-partner", "ahamove")
        page.wait_for_timeout(200)
        page.fill("#chk-name", "Mai Anh")
        page.fill("#chk-phone", "0912345678")
        page.click("#intermediary-checkout-form button[type='submit']")
        page.wait_for_timeout(300)
        assert page.locator("#view-orders.is-active").count() == 1
        page.screenshot(path=os.path.join(SHOT_DIR, "desktop_orders.png"), full_page=False)

        # Check all views + ensure ZERO internal text leaks + verify Green Podium
        for view in ["swap", "green", "shops", "market"]:
            page.locator(f'.topbar-links .nav-tab[data-view="{view}"]').click()
            page.wait_for_timeout(200)
            if view == "green":
                assert page.locator("#green-podium .podium-slot").count() == 3
                assert page.locator("#green-rank-list .rank-row").count() == 2
                page.locator("#green-podium").scroll_into_view_if_needed()
                page.wait_for_timeout(150)
                page.screenshot(path=os.path.join(SHOT_DIR, "desktop_green_podium.png"), full_page=False)
            txt = page.evaluate("() => document.body.innerText")
            for forbidden in ["PA1", "PA2", "Nhóm 15", "tài liệu/", "GitHub Pages", "Dự toán", "Kế hoạch triển khai"]:
                assert forbidden not in txt, f"Leaked text {forbidden} in view {view}"

        # Dark mode screenshot
        page.click("#theme-toggle")
        page.wait_for_timeout(250)
        page.screenshot(path=os.path.join(SHOT_DIR, "desktop_dark.png"), full_page=False)

        # Tablet & Mobile overflow checks
        for name, vp in [("tablet", {"width": 820, "height": 1180}), ("mobile", {"width": 390, "height": 844})]:
            pg = browser.new_page(viewport=vp)
            pg.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="networkidle")
            pg.wait_for_timeout(300)
            assert not pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth"), f"{name} overflow!"
            pg.screenshot(path=os.path.join(SHOT_DIR, f"{name}.png"), full_page=False)

        browser.close()

    assert len(errors) == 0, f"Browser runtime errors: {errors}"
    print("ALL V2 EDITORIAL + SHIPPING + ESCROW QA CHECKS PASSED!")
finally:
    srv.terminate()
