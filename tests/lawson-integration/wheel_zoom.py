"""Run against a built portfolio served by scripts/preview-site.mjs."""
import argparse
import math
import shutil

from playwright.sync_api import sync_playwright


def measure(browser, origin, ratio):
    page = browser.new_page(device_scale_factor=ratio)
    # Use the production import map and camera without starting the WebGL renderer.
    page.route('**/lawson/js/main.js', lambda route: route.fulfill(body='', content_type='text/javascript'))
    page.goto(origin.rstrip('/') + '/experiments/lawson/index.html')
    result = page.evaluate("""async () => {
        const {PerspectiveCamera} = await import('three');
        const {CameraSystem} = await import('./js/systems/CameraSystem.js');
        const canvas = document.querySelector('#viewport');
        const {camera, controls} = new CameraSystem(new PerspectiveCamera(), canvas, {});
        const distance = () => camera.position.distanceTo(controls.target);
        const start = distance();
        function wheel(deltaY, deltaMode = 0) {
            const event = new WheelEvent('wheel', {deltaY, deltaMode, cancelable: true});
            canvas.dispatchEvent(event);
            if (!event.defaultPrevented) throw Error('Wheel input escaped the camera');
            return distance() / start;
        }
        const samples = [[-1], [-100], [-1600], [-3, 1], [-1, 2]].map(([delta, mode]) => {
            const zoom = wheel(delta, mode);
            const back = wheel(-delta, mode);
            return [zoom, back];
        });
        return samples;
    }""")
    page.close()
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--origin', default='http://127.0.0.1:4173')
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        reference = None
        for ratio in (0.8, 1, 1.25, 2):
            results = measure(browser, args.origin, ratio)
            for zoom, back in results:
                assert 0.965 < zoom < 1 and math.isclose(back, 1), (ratio, zoom, back)
            tiny, notch, large, lines, page = (row[0] for row in results)
            assert tiny > lines > notch > large and math.isclose(large, page), results
            if reference is not None:
                assert math.isclose(notch, reference), (ratio, notch)
            reference = notch
        browser.close()
        print('PASS: LAWSON wheel zoom at four display densities')
