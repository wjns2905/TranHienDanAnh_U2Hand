import subprocess, time, sys, os, socket
from playwright.sync_api import sync_playwright

def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]

PORT = free_port()
ROOT = r"C:\Users\camka\OneDrive\Desktop\MaiAnh"
SHOT_DIR = r"C:\Users\camka\.gemini\antigravity\brain\142e3f24-9e0f-4dc8-946e-8c62fea58633\scratch\qa_shots"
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

        # 1. Desktop 1440x900 Light Mode + Full Interactive Flow Test
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
        page.on("console", lambda m: errors.append(f"CONSOLE {m.type}: {m.text}") if m.type == "error" else None)

        page.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="networkidle")
        page.wait_for_timeout(400)

        # Check all images loaded properly
        broken_imgs = page.evaluate("""() => {
            return Array.from(document.querySelectorAll('img')).map(img => ({
                src: img.getAttribute('src'),
                complete: img.complete,
                naturalWidth: img.naturalWidth
            })).filter(i => !i.complete || i.naturalWidth === 0);
        }""")
        assert len(broken_imgs) == 0, f"Broken images: {broken_imgs}"

        # Check horizontal overflow
        overflow_desktop = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        assert not overflow_desktop, "Horizontal overflow on desktop!"

        page.screenshot(path=os.path.join(SHOT_DIR, "desktop_light.png"), full_page=False)

        # Test Search & Filter
        page.fill("#hero-search-input", "IELTS")
        page.wait_for_timeout(150)
        assert page.locator("#product-grid .product-card").count() == 1, "Search filter failed"
        page.fill("#hero-search-input", "")
        page.wait_for_timeout(150)
        assert page.locator("#product-grid .product-card").count() == 12, "Reset search failed"

        # Test Detail Modal + Add to Cart + Meetup Order
        page.locator("#product-grid .product-card").first.locator('button[data-action="open-detail"]').click()
        page.wait_for_timeout(250)
        assert page.locator("#detail-modal.is-open").count() == 1, "Detail modal did not open"
        page.locator("#detail-modal [data-action='add-cart']").click()
        page.wait_for_timeout(200)
        page.locator("#detail-modal [data-close-overlay]").click()
        page.wait_for_timeout(200)

        assert page.locator("#cart-count").inner_text() == "1", "Cart count did not update to 1"
        page.click("#open-cart-btn")
        page.wait_for_timeout(250)
        page.fill("#ord-name", "Mai Anh Test")
        page.fill("#ord-phone", "0912345678")
        page.click("#meetup-order-form button[type='submit']")
        page.wait_for_timeout(250)
        assert page.locator("#cart-count").inner_text() == "0", "Cart should empty after meetup order"
        page.locator("#cart-drawer [data-close-overlay]").click()
        page.wait_for_timeout(200)

        # Test Swap Tab
        page.locator('.nav-tabs .nav-tab[data-view="swap"]').click()
        page.wait_for_timeout(200)
        assert page.locator("#view-swap.is-active").count() == 1

        # Test Green Points Tab & Bottle Check-in
        page.locator('.nav-tabs .nav-tab[data-view="green"]').click()
        page.wait_for_timeout(200)
        before_pts = int(page.locator("#green-points-balance").inner_text())
        page.fill("#bottle-count", "5")
        page.click("#recycle-form button[type='submit']")
        page.wait_for_timeout(200)
        after_pts = int(page.locator("#green-points-balance").inner_text())
        assert after_pts == before_pts + 10, f"Expected +10 pts, got {before_pts} -> {after_pts}"
        page.screenshot(path=os.path.join(SHOT_DIR, "desktop_green.png"), full_page=False)

        # Test Shops & Support Tab (and verify NO internal system/budget/project info is leaked)
        page.locator('.nav-tabs .nav-tab[data-view="shops"]').click()
        page.wait_for_timeout(250)
        assert page.locator("#shops-list .panel-box").count() >= 2
        body_text = page.evaluate("() => document.body.innerText")
        for forbidden in ["PA1", "PA2", "Nhóm 15", "tài liệu/", "GitHub Pages", "Dự toán", "Kế hoạch triển khai"]:
            assert forbidden not in body_text, f"Forbidden internal text leaked on public UI: {forbidden}"

        # Test Chatbot U2Bot
        page.click("#chatbot-launcher")
        page.wait_for_timeout(200)
        page.locator(".chat-chip").first.click()
        page.wait_for_timeout(350)
        assert page.locator("#chatbot-messages .chat-msg").count() >= 3

        # Switch back to market & test Dark Mode
        page.locator('.nav-tabs .nav-tab[data-view="market"]').click()
        page.click("#theme-toggle")
        page.wait_for_timeout(250)
        assert page.evaluate("() => document.documentElement.getAttribute('data-theme')") == "dark"
        page.screenshot(path=os.path.join(SHOT_DIR, "desktop_dark.png"), full_page=False)

        # 2. Tablet 820x1180
        page_tab = browser.new_page(viewport={"width": 820, "height": 1180})
        page_tab.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="networkidle")
        page_tab.wait_for_timeout(300)
        assert not page_tab.evaluate("() => document.documentElement.scrollWidth > window.innerWidth"), "Tablet overflow!"
        page_tab.screenshot(path=os.path.join(SHOT_DIR, "tablet.png"), full_page=False)

        # 3. Mobile 390x844
        page_mob = browser.new_page(viewport={"width": 390, "height": 844})
        page_mob.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="networkidle")
        page_mob.wait_for_timeout(300)
        assert not page_mob.evaluate("() => document.documentElement.scrollWidth > window.innerWidth"), "Mobile overflow!"
        page_mob.screenshot(path=os.path.join(SHOT_DIR, "mobile.png"), full_page=False)

        browser.close()

    assert len(errors) == 0, f"Browser runtime errors: {errors}"
    print("ALL PLAYWRIGHT QA CHECKS PASSED! Zero console errors, zero broken images, zero overflow.")
finally:
    srv.terminate()
