"""Check particle drawing, hit testing and fallback on the real tour in Chromium."""
import sys
from playwright.sync_api import sync_playwright
from step11_common import go, launch, ready


# Inspect the isolated pointer surface without exposing it in production.
PROBE = """() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        const ctx = getContext.call(this, type, ...args);
        if (type === '2d' && this.getRootNode().host?.tagName === 'SPAN') {
            const probe = window.pointerProbe = { surface: this, count: 0, burst: 0, reach: 0 };
            const { arc, clearRect } = ctx;
            ctx.clearRect = (...args) => {
                probe.count = 0;
                return clearRect.apply(ctx, args);
            };
            ctx.arc = (...args) => {
                probe.burst = Math.max(probe.burst, ++probe.count);
                probe.reach = Math.max(probe.reach, Math.abs(args[0]), Math.abs(args[1]));
                return arc.apply(ctx, args);
            };
        }
        return ctx;
    };
}"""


def cursor(page, state):
    result = page.evaluate("""() => {
        const nodes = document.querySelectorAll('[data-water-cursor]');
        if (nodes.length !== 1) return nodes.length;
        const node = nodes[0], r = node.getBoundingClientRect();
        const x = r.x + r.width / 2, y = r.y + r.height / 2;
        const under = document.elementFromPoint(x, y);
        return [node.dataset.waterCursor, getComputedStyle(node).pointerEvents,
                getComputedStyle(under).cursor, x, y];
    }""")
    assert isinstance(result, list) and result[:3] == [state, 'none', 'none'], result
    return result[3:]


def check(browser, url):
    errors = []
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    page.set_default_timeout(60000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script(f'({PROBE})()')
    ready(page, url)
    page.wait_for_selector('main[data-layout-ready=true][data-reading-mode=immersive]')
    page.mouse.move(630, 352)
    assert cursor(page, 'free') == [630, 352]
    assert page.evaluate('pointerProbe.count') >= 600
    still = page.evaluate('pointerProbe.surface.toDataURL()')
    page.wait_for_function('before => pointerProbe.surface.toDataURL() !== before', arg=still)

    stop = page.locator('#tour-stop-about')
    page.evaluate('pointerProbe.reach = 0')
    stop.hover()
    cursor(page, 'hover')
    # A long move across controls should leave droplets well outside the orb.
    assert page.evaluate('pointerProbe.reach') > 90
    page.wait_for_function('pointerProbe.count < 650')
    page.evaluate('pointerProbe.burst = 0')
    page.mouse.down()
    cursor(page, 'pressed')
    assert page.evaluate('pointerProbe.burst') > 750
    page.mouse.up()
    page.wait_for_selector('#tour-stop-about[aria-current]')
    go(page, 5.95)
    page.locator('#film-slice-current').click()
    close = page.locator('.film-dialog[open] .film-dialog-close')
    close.hover()
    cursor(page, 'hover')
    assert page.locator('.film-dialog[open] [data-water-cursor]').count() == 1
    close.click()
    page.wait_for_selector('#tour-host[data-overlay-state=closed]')
    page.mouse.move(55, 450)
    assert cursor(page, 'free') == [55, 450]

    page.emulate_media(reduced_motion='reduce')
    page.wait_for_timeout(250)
    still = page.evaluate('pointerProbe.surface.toDataURL()')
    page.mouse.move(175, 460)
    assert cursor(page, 'free') == [175, 460]
    page.wait_for_timeout(150)
    assert page.evaluate('pointerProbe.surface.toDataURL()') == still
    page.emulate_media(forced_colors='active')
    page.wait_for_selector('[data-water-cursor]', state='detached')
    assert not page.locator('html[data-water-pointer]').count()
    assert stop.evaluate('e => getComputedStyle(e).cursor') != 'none'
    page.close()

    mobile = browser.new_page(has_touch=True, is_mobile=True, viewport={'width': 390, 'height': 844})
    mobile.on('pageerror', lambda e: errors.append(str(e)))
    ready(mobile, url)
    mobile.touchscreen.tap(160, 380)
    assert not mobile.locator('[data-water-cursor], html[data-water-pointer]').count()
    mobile.close()
    assert not errors, errors


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = launch(pw, extra=['--disable-gpu-compositing', '--disable-dev-shm-usage'])
        check(browser, sys.argv[1].rstrip('/') + '/?waterTime=2')
        browser.close()
    print('Water cursor checks passed')
