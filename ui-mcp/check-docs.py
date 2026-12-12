"""Check the static Agent Patterns site with Python Playwright and Chromium."""

import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parent


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_navigation(page, base):
    page.goto(base)
    page.locator('.library-link[href="#/ui"]').click()
    expect(page.locator('.results')).to_have_text('304 mẫu')
    page.locator('#q').fill('chat composer')
    expect(page.locator('.caption div a').first).to_have_text('Chat Composer')
    page.locator('.tile .save').first.click()
    page.locator('.caption div a').first.click()
    expect(page.locator('.workspace')).to_have_attribute('data-view', 'preview')
    expect(page.locator('.detail-heading .badge, .work > .meta')).to_have_count(0)
    expect(page.locator('.description')).to_have_text(
        'Prompt composer with model picker, voice input, app connections and approval request.'
    )
    zoom = page.locator('.result .panel-head select')
    zoom.select_option('1.5')
    expect(page.locator('.sandbox .full')).to_have_css('zoom', '1.5')
    zoom.select_option('')
    page.locator('.modes button').nth(1).click()
    expect(page.locator('.workspace')).to_have_attribute('data-view', 'split')
    page.locator('.sample textarea').fill('Draft / 01')
    page.locator('.modes button').last.click()
    expect(page.locator('.filename')).to_have_text('chat-composer.jsx')
    page.locator('.actions .primary').click()
    expect(page.locator('.actions .primary')).to_have_text('Đã sao chép')
    copied = page.evaluate('navigator.clipboard.readText()')
    assert copied.replace('\r', '') == page.locator('.source').text_content().replace('\r', '')
    with page.expect_download() as result:
        page.locator('.actions [download]').click()
    assert result.value.suggested_filename == 'chat-composer.jsx'
    assert result.value.path().read_text('utf8') == copied.replace('\r', '')
    page.locator('.modes button').first.click()
    expect(page.locator('.sample textarea')).to_have_value('Draft / 01')
    page.locator('.crumb a').first.click()
    expect(page.locator('#q')).to_have_value('')
    expect(page.locator('.results')).to_have_text('304 mẫu')
    page.locator('.heading .control[href*="saved"]').click()
    expect(page.locator('.results')).to_have_text('1 mẫu')
    page.locator('#lang').click()
    expect(page.locator('.library h1')).to_have_text('UI library')
    page.locator('#theme').click()
    expect(page.locator('html')).to_have_attribute('data-theme', 'light')
    page.locator('.tile .copy-card').click()
    expect(page.locator('.copy-card [role="status"]')).to_have_text('Copied')
    assert page.evaluate('navigator.clipboard.readText()') == copied
    page.locator('#sidenav a[href="#/catalog"]').click()
    expect(page.locator('#catalog')).to_be_visible()
    page.locator('#sidenav a[href="#/ui"]').click()
    expect(page.locator('.results')).to_have_text('304 examples')
    page.locator('.choices a').nth(2).click()
    expect(page.locator('.results')).to_have_text('59 examples')
    page.locator('.choices a').first.click()
    expect(page.locator('.results')).to_have_text('304 examples')
    expect(page.locator('.tile .badge, .filters select, .heading p')).to_have_count(0)
    for cols in (4, 3):
        page.get_by_role('button', name=f'{cols} columns').click()
        assert page.locator('.cards').evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")==cols
        page.wait_for_function("""() => {
            const frame = document.querySelector('main>div').shadowRoot
              .querySelector('.mini[data-example="chat-composer"]')
            const card = frame?.querySelector('.ac-box')
            if (!card) return false
            const fill = card.getBoundingClientRect().width / frame.clientWidth
            return fill > 0.8 && fill < 1
        }""", timeout=5000)
    page.evaluate("location.hash='/ui/badge?view=split'")
    expect(page.locator('.filename')).to_have_text('badge-clean.tsx')
    page.locator('.actions select').select_option('classic')
    expect(page.locator('.filename')).to_have_text('badge.tsx')
    expect(page.locator('.source')).to_contain_text('MIT License')
    page.evaluate("location.hash='/ui/testimonial-wall'")
    page.locator('.crumb a').get_by_text('Social proof').click()
    expect(page.locator('.results')).to_have_text('2 examples')
    page.get_by_role('button', name='Copy code · Testimonial Wall').click()
    expect(page.locator('.copy-card [role="status"]').last).to_have_text('Copied')
    raw = ROOT / 'vendor/affectui/blocks/testimonial-wall-clean.tsx'
    assert page.evaluate('navigator.clipboard.readText()').replace('\r', '').endswith(raw.read_text('utf8'))
    page.locator('.caption div a').last.click()
    page.locator('.crumb a').get_by_text('Blocks').click()
    expect(page.locator('.results')).to_have_text('17 examples')
    page.evaluate("location.hash='/ui/thinking-state'")
    page.locator('.ts-more').click()
    expect(page.locator('.ts-chip[aria-pressed]')).to_have_count(7)
    page.locator('.ts-chip').first.click()
    expect(page.locator('.ts-note')).to_contain_text('Signups fell 18%')
    page.locator('.ts-toggle').click()
    expect(page.locator('.ts-history')).to_be_hidden()
    page.locator('.ts-toggle').click()
    expect(page.locator('.ts-history')).to_be_visible()
    for width in [320, 390, 768, 1024, 1440]:
        page.set_viewport_size({'width': width, 'height': 900})
        assert page.evaluate('document.body.scrollWidth <= innerWidth'), width


def check_examples(page):
    items = json.loads((ROOT / '.cache/catalog.json').read_text('utf8'))
    checked = 0
    for item in items:
        slug = item['id']
        for style in (['clean', 'classic'] if item.get('clean') else ['classic']):
            if item['tier'] != 'Free':
                file = ROOT / 'examples' / (slug + '.jsx')
            else:
                name = slug + ('-clean' if style == 'clean' else '') + '.tsx'
                file = ROOT / 'vendor/affectui' / item['section'] / name
            page.evaluate('h=>location.hash=h', f'/ui/{slug}?view=split&style={style}')
            page.wait_for_function("""name => {
              const root = document.querySelector('main>div')?.shadowRoot
              const sample = root?.querySelector('.sample')
              return root?.querySelector('.filename')?.textContent === name &&
                     sample?.children.length && sample.textContent !== 'Loading…'
            }""", arg=file.name, timeout=10000)
            text = page.locator('.source').text_content().replace('\r', '')
            assert text.endswith(file.read_text('utf8')), file
            assert page.locator('.sample').evaluate(
                "el=>el.clientHeight>1 && !el.innerText.includes('Preview failed')"
            ), file
            checked += 1
    print(f'{checked} previews and source files matched')


def main():
    handler = partial(Handler, directory=str(ROOT.parent / 'docs'))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch()
                page = browser.new_page(viewport={'width': 1440, 'height': 920},
                                        permissions=['clipboard-read', 'clipboard-write'])
                errors = []
                page.on('pageerror', lambda error: errors.append((page.url, str(error))))
                check_navigation(page, f'http://127.0.0.1:{server.server_port}/')
                page.goto((ROOT.parent / 'docs/index.html').as_uri() + '#/ui/testimonial-wall?view=split')
                expect(page.locator('.filename')).to_have_text('testimonial-wall-clean.tsx')
                expect(page.locator('.sample')).to_be_visible()
                check_examples(page)
                assert not errors, errors
                browser.close()
        finally:
            server.shutdown()


if __name__ == '__main__':
    main()
