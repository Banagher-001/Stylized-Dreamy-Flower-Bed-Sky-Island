"""Run against a local Vite or production origin with Python Playwright."""
import sys
from playwright.sync_api import sync_playwright
from step11_common import data, launch, ready, settled


def check(page, origin):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    ready(page, origin + '/?waterTime=2')
    page.wait_for_selector('main[data-layout-ready=true][data-reading-mode=immersive]')

    # One large native wheel crossing both stations must stop at the first.
    page.mouse.move(30, 320)
    page.mouse.wheel(0, 7200)
    settled(page, 3.34)
    assert data(page)['readingOpacity'] == '1.0000000'
    page.wait_for_function('document.querySelector(".ar-tools-browser").dataset.entranceReason === "completed"')
    page.evaluate('''() => {
      window.claimed = false;
      window.addEventListener("wheel", e => { window.claimed = e.defaultPrevented }, {once:true});
    }''')
    page.mouse.move(635, 455)
    page.mouse.wheel(0, 300)
    page.wait_for_function('window.claimed')
    assert page.evaluate('scrollY') == 3006

    page.mouse.move(30, 320)
    page.mouse.wheel(0, 140)
    settled(page, 3.34 + 140 / 900)
    page.mouse.wheel(0, 3400)
    settled(page, 5.95)
    page.locator('#film-slice-current').click()
    page.wait_for_selector('#tour-host[data-overlay-state=open]')
    page.mouse.wheel(0, 260)
    page.keyboard.press('Escape')
    page.wait_for_selector('#tour-host[data-overlay-state=closed]')
    settled(page, 5.95)

    page.mouse.move(30, 320)
    page.mouse.wheel(0, 620)
    # This gesture crosses B3's reveal point when a video gallery is present.
    if page.locator('[data-video-gallery]').count():
        settled(page, 6.84)
        assert page.locator('[data-video-gallery]').is_visible()
    else:
        settled(page, 5.95 + 620 / 900)
    page.mouse.wheel(0, -5400)
    settled(page, 5.95)
    page.wait_for_timeout(250)
    page.mouse.wheel(0, -5100)
    settled(page, 3.34)
    page.locator('#tour-stop-water').click()
    settled(page, 11.5)

    # Deliver a deterministic, tightly spaced tail in one JS task. Rendering
    # between Playwright wheel calls can take longer than the gesture itself.
    page.locator('#tour-stop-about').click()
    settled(page, 1.74)
    results = page.evaluate('''() => {
      function wheel(deltaY, extra = {}) {
        const e = new WheelEvent('wheel', {deltaY, cancelable:true, bubbles:true, ...extra});
        document.body.dispatchEvent(e);
        return e.defaultPrevented;
      }
      wheel(1250);
      scrollBy(0, 1250);
      dispatchEvent(new Event('scroll'));
      const landed = scrollY;
      const tail = [120, 60, 10, 3, -1].map(d => wheel(d));
      const horizontal = wheel(1, {deltaX:40});
      const zoom = wheel(10, {ctrlKey:true});
      const reverse = wheel(-90);
      return {landed, tail, horizontal, zoom, reverse};
    }''')
    assert results == dict(landed=3006, tail=[True]*5, horizontal=False, zoom=False, reverse=False), results
    settled(page, 3.34)
    page.locator('#tour-layout-toggle').click()
    page.wait_for_selector('main[data-reading-mode=stable]')
    page.mouse.move(22, 330)
    y = page.evaluate('scrollY')
    page.mouse.wheel(0, 120)
    page.wait_for_function('y => scrollY > y', arg=y)
    assert not errors, errors


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = launch(pw)
        check(browser.new_page(viewport={'width': 1440, 'height': 900}), sys.argv[1].rstrip('/'))
        browser.close()
    print('Card reading stops passed')
