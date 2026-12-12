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
    expect(page.locator('.source')).to_contain_text('export function Badge')
    expect(page.locator('.source')).not_to_contain_text('MIT License')
    page.locator('.actions .primary').click()
    expect(page.locator('.actions .primary')).to_have_text('Copied')
    assert 'MIT License' in page.evaluate('navigator.clipboard.readText()')
    with page.expect_download() as result:
        page.locator('.actions [download]').click()
    assert 'MIT License' in result.value.path().read_text('utf8')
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


def check_library(page):
    page.evaluate('location.hash = "/ui?section=components&page=2"')
    expect(page.locator('.library > footer')).to_have_count(0)
    page.locator('.pages').get_by_role('link', name='Page 4', exact=True).click()
    expect(page.locator('.pages [aria-current]')).to_have_text('4')
    assert 'section=components' in page.url
    page.locator('.topic-toggle').click()
    page.locator('#topic-list a[href*="set=chat"]').click()
    expect(page.locator('.topic-toggle')).to_contain_text('Chat & answers')
    assert 'page=' not in page.url
    page.evaluate('location.hash = "/ui?q=dropdown%20menu"')
    expect(page.locator('.mini[data-example="dropdown-menu"]')).to_contain_text('Mentions only')
    expect(page.locator('.topics, .mini .demoNotify')).to_have_count(0)

    def visit(slug):
        page.evaluate('slug => location.hash = "/ui/" + slug', slug)
        return page.locator(f'.full[data-example="{slug}"] .sample')

    team = visit('avatar')
    team.get_by_role('button', name='Ivy Tran').click()
    expect(team).to_contain_text('4 selected')
    expect(team).to_contain_text('+1')
    report = visit('change-summary')
    report.get_by_role('button', name='30 days').click()
    expect(report.locator('.dailyBars i')).to_have_count(30)
    expect(report).to_contain_text('vs. prior 30 days')

    for style in ('clean', 'classic'):
        dropdown = visit('dropdown-menu')
        page.locator('.actions select').select_option(style)
        dropdown.locator('.demoNotify').click()
        dropdown.get_by_role('menuitemradio').first.click()
        expect(dropdown.locator('.demoNotify')).to_have_text('All activity')
        files = visit('context-menu')
        page.locator('.actions select').select_option(style)
        files.locator('.demoEntry').nth(1).click(button='right')
        files.get_by_role('menuitem', name='Pin to top').click()
        expect(files.locator('.demoEntry').first).to_contain_text('Cover art')
        files.get_by_role('button', name='Undo').click()
        files.locator('.demoEntry').first.press('Shift+F10')
        page.keyboard.press('ArrowDown')
        page.keyboard.press('Enter')
        expect(files).to_contain_text('Launch brief copy')
        files.locator('.demoEntry').last.click()
        files.get_by_role('menuitem', name='Move to trash').click()
        expect(files.locator('.demoEntry')).to_have_count(3)

        page.emulate_media(reduced_motion='reduce' if style == 'classic' else 'no-preference')
        thread = visit('comment-thread')
        page.locator('.actions select').select_option(style)
        if style == 'clean':
            card = thread.locator('section')
            expect(card).to_be_visible()
            light = card.evaluate('e => getComputedStyle(e).backgroundColor')
            page.evaluate('document.documentElement.classList.add("dark")')
            expect(card).not_to_have_css('background-color', light)
            page.evaluate('document.documentElement.classList.remove("dark")')
            expect(card).to_have_css('background-color', light)
        status = thread.get_by_role('button', name='Checked 6 items')
        details = thread.locator('[class$="__details"]')
        expect(status).to_have_attribute('aria-expanded', 'false')
        expect(details).to_have_attribute('inert', '')
        status.press('Enter')
        expect(status).to_have_attribute('aria-expanded', 'true')
        expect(details).not_to_have_attribute('inert', '')
        expect(thread.locator('[aria-live="polite"]')).to_be_visible()
        thread.get_by_role('textbox').fill('Suggest alt text')
        thread.get_by_role('textbox').press('Enter')
        thinking = thread.locator('[class$="__thinking"]')
        expect(thinking).to_be_visible()
        animation = thinking.evaluate("""el => getComputedStyle(el,
            el.tagName === 'SPAN' ? '::after' : null).animationName""")
        assert (animation == 'none') == (style == 'classic')
        expect(thread).to_contain_text('Suggested alt text')
    page.emulate_media(reduced_motion='no-preference')


def check_interactions(page):
    def visit(slug):
        page.evaluate('slug => location.hash = "/ui/" + slug', slug)
        sample = page.locator(f'.full[data-example="{slug}"] .sample')
        expect(sample).to_be_visible()
        return sample

    chart = visit('context-map')
    chart.get_by_role('button', name='Compact', exact=True).click()
    expect(chart.locator('footer')).to_contain_text('47k tokens saved')
    chart.get_by_role('button', name='Restore').click()
    expect(chart.locator('.ct-grid button')).to_have_count(6)

    jobs = visit('running-now')
    jobs.get_by_role('button', name='Pause Weekly report').click()
    expect(jobs.locator('.run-summary')).to_contain_text('2 running')
    jobs.get_by_role('button', name='Review', exact=True).click()
    jobs.get_by_role('button', name='Approve $240').click()
    expect(jobs.locator('.run-list')).to_contain_text('Refund approved')

    timeline = visit('mission-timeline')
    timeline.get_by_role('button', name='Failed', exact=True).click()
    expect(timeline.locator('.mc-lane')).to_have_count(1)
    timeline.get_by_role('button', name='Retry').click()
    expect(timeline).to_contain_text('No agents match')

    picker = visit('integration-picker')
    picker.get_by_placeholder('Search integrations').fill('notion')
    expect(picker.locator('.service-detail b')).to_have_text('Notion')
    picker.get_by_role('button', name='Connect', exact=True).click()
    expect(picker.locator('.service-detail button')).to_have_text('Disconnect')

    for width in (320, 390, 768, 1024, 1440):
        page.set_viewport_size({'width': width, 'height': 900})
        for slug in ('agent-timing', 'agent-cursors', 'agent-metro-map',
                     'context-map', 'running-now', 'mission-timeline', 'threat-model'):
            sample = visit(slug)
            expect(sample.locator('section, .editor-panel, .board').first).to_be_visible()
            assert sample.evaluate('el => el.scrollWidth <= el.clientWidth + 1'), (width, slug)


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
                check_library(page)
                check_interactions(page)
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
