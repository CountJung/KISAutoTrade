import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { chromium } from '@playwright/test';
import { parseTasks, inlineMarkdown, renderTodo, checkFreshness } from './render-todo.mjs';

const source = `## 즉시 작업
- [ ] **🟢 자동 구현** **P1-SCOPE-01 — 선택 계좌 격리**
  - [ ] 합성 회귀를 확인한다.
- [ ] **🟢 자동 구현** **SOXQ-P2-01 — [연구 자료](research/report.md)**
`;

test('only actionable top-level items are published; the queue may be empty', () => {
  const tasks = parseTasks(source);
  assert.deepEqual(tasks.map((task) => task.id), ['p1-scope-01', 'soxq-p2-01']);
  assert.equal(tasks[0].body.length, 1);
  assert.equal(tasks[0].section, '즉시 작업');
  assert.deepEqual(parseTasks('# 할 일\n- [x] 완료\n  - [ ] 과거 하위 조건'), []);
  assert.match(renderTodo('# 할 일'), /바로 진행할 작업 0개/u);
  for (const label of ['🟠 사용자 판단 대기', '🟠 사용자 검증·자료 대기']) {
    assert.throws(() => parseTasks(`- [ ] **${label}** 보류`), /pending.md/u);
  }
  assert.throws(() => parseTasks('- [ ] 상태 없이 추가한 항목'), /상태를 명시/u);
  assert.throws(() => parseTasks(source + '- [ ] **🟢 자동 구현** **P1-SCOPE-01 — 다른 제목**'), /중복/u);
});

test('published document matches the current queue and navigation targets exist', () => {
  const readDoc = (name) => readFileSync(new URL(`../docs/${name}`, import.meta.url), 'utf8');
  checkFreshness(readDoc('todo.md'), readDoc('todo.html'));
  for (const target of ['pending.md', 'completed-history.md']) assert.match(readDoc(target), /^# /u);
});

test('source changes invalidate HTML and markup cannot execute source HTML or unsafe links', () => {
  const html = renderTodo(source);
  checkFreshness(source, html);
  assert.throws(() => checkFreshness(source + '\n새로운 설명\n', html), /원본과 다릅니다/u);
  const escaped = inlineMarkdown('<script>bad()</script> [unsafe](javascript:bad) [good](research/report.md) `**literal**`');
  assert.ok(!escaped.includes('<script>'));
  assert.ok(!escaped.includes('href="javascript:'));
  assert.ok(escaped.includes('href="research/report.md"'));
  assert.ok(escaped.includes('<code>**literal**</code>'));
});

test('generated document preserves every open source item and supports keyboard search at mobile width', async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setContent(renderTodo(source));
    const tasks = parseTasks(source);
    assert.equal(await page.locator('article.task').count(), tasks.length);
    const visibleTitles = tasks.map((task) => task.title.replace(/\[([^\]]+)\]\([^)]+\)/gu, '$1').replace(/\*\*/gu, '').replace(/`/gu, ''));
    for (const [index, task] of tasks.entries()) {
      const card = page.locator(`#${task.id}`);
      assert.equal(await card.getAttribute('data-source-line'), String(task.line));
      const visibleTitle = visibleTitles[index];
      assert.ok((await card.textContent()).includes(visibleTitle), task.id);
      for (const link of task.title.matchAll(/\[([^\]]+)\]\(([^)]+)\)/gu)) {
        assert.equal(await card.getByRole('link', { name: link[1], exact: true }).getAttribute('href'), link[2]);
      }
    }
    const navigation = page.getByRole('navigation', { name: '작업 문서' });
    assert.equal(await navigation.getByRole('link', { name: '결정·검증 대기' }).getAttribute('href'), 'pending.md');
    assert.equal(await navigation.getByRole('link', { name: '완료·검증 이력' }).getAttribute('href'), 'completed-history.md');
    await page.getByLabel('할일 검색').focus();
    // Search the stable item ID using keyboard input.
    await page.keyboard.type(tasks[0].id);
    assert.equal(await page.locator('article.task:visible').count(), 1);
    await page.getByLabel('할일 검색').fill('없는항목_결과없음');
    assert.equal(await page.locator('article.task:visible').count(), 0);
    assert.equal(await page.locator('#empty').isVisible(), true);
    await page.getByLabel('할일 검색').fill('');
    assert.equal(await page.locator('article.task:visible').count(), tasks.length);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.deepEqual(errors, []);
    await page.emulateMedia({ colorScheme: 'dark' });
    assert.equal(await page.getByRole('heading', { name: 'KISAutoTrade — 바로 진행할 작업' }).isVisible(), true);
    // No script is needed to read the complete document and evidence links offline.
    const noScript = await browser.newContext({ javaScriptEnabled: false });
    const plain = await noScript.newPage();
    await plain.setContent(renderTodo(source));
    assert.equal(await plain.locator('article.task:visible').count(), tasks.length);
    await noScript.close();
  } finally {
    await browser.close();
  }
});
