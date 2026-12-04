/**
 * Builds an isolated HTML5 srcDoc string for <iframe sandbox="...">.
 * Executes inline JS only when js is non-empty.
 */
export function buildSandboxDocument(html = '', css = '', js = '') {
  const safeCss = (css || '').replace(/<\/style/gi, '');
  const trimmedJs = (js || '').trim();
  const safeJs = trimmedJs.replace(/<\/script/gi, '<\\/script');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      *, *::before, *::after {
        box-sizing: inherit;
      }
      html {
        box-sizing: content-box;
      }
      body {
        margin: 0;
        padding: 8px;
        background: #181c22;
        color: #f1f5f9;
        font-family: Inter, system-ui, -apple-system, sans-serif;
        min-height: 100%;
      }
      ${safeCss}
    </style>
  </head>
  <body>
    ${html}
    ${
      safeJs
        ? `<script>
      try {
        ${safeJs}
      } catch (err) {
        console.error('Sandbox JS Error:', err);
      }
    </script>`
        : ''
    }
  </body>
</html>`;
}

function parseTracks(trackValue) {
  if (!trackValue || trackValue === 'none') return [];
  return trackValue
    .trim()
    .split(/\s+/)
    .map((token) => parseFloat(token))
    .filter((n) => !Number.isNaN(n));
}

function hasKeyframesRule(doc, name) {
  try {
    for (const sheet of Array.from(doc.styleSheets || [])) {
      const rules = Array.from(sheet.cssRules || []);
      for (const rule of rules) {
        if (rule.type === 7 && rule.name === name) {
          return true;
        }
      }
    }
  } catch {
    // Fallback below if stylesheet access is restricted
  }
  return false;
}

/**
 * Evaluates declarative validationRules against a rendered iframe's DOM & getComputedStyle().
 */
export function evaluateSandbox(iframe, validationRules = [], rawCss = '', rawHtml = '', rawJs = '') {
  const doc = iframe?.contentDocument;
  const win = iframe?.contentWindow;

  if (!doc || !win || !doc.body) {
    return {
      allPassed: false,
      passedCount: 0,
      totalCount: validationRules.length,
      results: validationRules.map((rule) => ({
        id: rule.id,
        label: rule.label,
        passed: false,
        actual: 'Sandbox loading...',
      })),
    };
  }

  const results = validationRules.map((rule) => {
    try {
      if (rule.type === 'tagExists') {
        const count = doc.querySelectorAll(rule.selector).length;
        const minCount = rule.minCount ?? 1;
        return {
          id: rule.id,
          label: rule.label,
          passed: count >= minCount,
          actual: `Found ${count}`,
        };
      }

      if (rule.type === 'cssRuleText') {
        const regex = new RegExp(rule.pattern, rule.flags || 'i');
        const passed = regex.test(rawCss || '');
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: passed ? 'Matched' : 'Not found in CSS',
        };
      }

      if (rule.type === 'htmlText') {
        const regex = new RegExp(rule.pattern, rule.flags || 'i');
        const passed = regex.test(rawHtml || '');
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: passed ? 'Matched in HTML' : 'Not found in HTML',
        };
      }

      if (rule.type === 'jsRuleText') {
        const regex = new RegExp(rule.pattern, rule.flags || 'i');
        const passed = regex.test(rawJs || '');
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: passed ? 'Matched in JS' : 'Not found in JS',
        };
      }

      if (rule.type === 'domText') {
        const targetEl = doc.querySelector(rule.selector);
        if (!targetEl) {
          return {
            id: rule.id,
            label: rule.label,
            passed: false,
            actual: `Missing element "${rule.selector}"`,
          };
        }
        const actualText = (targetEl.textContent || '').trim();
        let passed = false;
        if (rule.expected !== undefined) passed = actualText === rule.expected;
        else if (rule.contains !== undefined) passed = actualText.includes(rule.contains);
        else if (rule.notEmpty) passed = actualText.length > 0;
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: actualText ? `"${actualText}"` : 'empty',
        };
      }

      if (rule.type === 'domAction') {
        const triggerEl = doc.querySelector(rule.targetSelector);
        const checkEl = doc.querySelector(rule.checkSelector);
        if (!triggerEl || !checkEl) {
          return {
            id: rule.id,
            label: rule.label,
            passed: false,
            actual: !triggerEl ? `Missing "${rule.targetSelector}"` : `Missing "${rule.checkSelector}"`,
          };
        }

        if (rule.action === 'click') {
          if (rule.checkType === 'togglesClass') {
            const before = checkEl.classList.contains(rule.expectedClass);
            triggerEl.click();
            const after = checkEl.classList.contains(rule.expectedClass);
            if (rule.restore) triggerEl.click();
            const passed = after !== before;
            return {
              id: rule.id,
              label: rule.label,
              passed,
              actual: passed ? `Toggled .${rule.expectedClass}` : `Class .${rule.expectedClass} unchanged`,
            };
          }

          if (rule.checkType === 'incremented') {
            const beforeNum = parseFloat((checkEl.textContent || '').trim()) || 0;
            triggerEl.click();
            const afterNum = parseFloat((checkEl.textContent || '').trim()) || 0;
            const passed = afterNum > beforeNum;
            return {
              id: rule.id,
              label: rule.label,
              passed,
              actual: passed ? `${beforeNum} → ${afterNum}` : `Stayed at ${afterNum}`,
            };
          }
        }

        if (rule.action === 'input') {
          const prevVal = triggerEl.value;
          const prevText = checkEl.textContent;
          triggerEl.value = rule.inputValue ?? '';
          triggerEl.dispatchEvent(new win.Event('input', { bubbles: true }));
          const actualText = (checkEl.textContent || '').trim();
          const passed = actualText === rule.expectedText;
          if (rule.restore) {
            triggerEl.value = prevVal;
            checkEl.textContent = prevText;
          }
          return {
            id: rule.id,
            label: rule.label,
            passed,
            actual: actualText ? `"${actualText}"` : 'empty',
          };
        }
      }

      if (rule.type === 'keyframes') {
        const defined = hasKeyframesRule(doc, rule.name);
        let bound = true;
        let actual = defined ? `@keyframes ${rule.name}` : 'Missing @keyframes';
        if (rule.selector) {
          const target = doc.querySelector(rule.selector);
          const animName = target ? win.getComputedStyle(target).animationName : '';
          bound = Boolean(target && animName.split(',').map((s) => s.trim()).includes(rule.name));
          actual = bound ? `Bound to ${rule.name}` : `animationName: ${animName || 'none'}`;
        }
        return {
          id: rule.id,
          label: rule.label,
          passed: defined && bound,
          actual,
        };
      }

      const el = doc.querySelector(rule.selector);
      if (!el) {
        return {
          id: rule.id,
          label: rule.label,
          passed: false,
          actual: `Missing element "${rule.selector}"`,
        };
      }

      if (rule.type === 'attr') {
        const hasAttr = el.hasAttribute(rule.attr);
        const val = el.getAttribute(rule.attr) ?? '';
        let passed = false;
        if (rule.absent) passed = !hasAttr;
        else if (rule.exists) passed = hasAttr;
        else if (rule.notEmpty) passed = hasAttr && val.trim().length > 0;
        else if (rule.contains) passed = val.toLowerCase().includes(rule.contains.toLowerCase());
        else if (rule.expected !== undefined) passed = val === rule.expected;

        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: hasAttr ? `${rule.attr}="${val}"` : `No ${rule.attr}`,
        };
      }

      const computed = win.getComputedStyle(el);

      if (rule.type === 'css') {
        const actualVal = String(computed[rule.property] ?? '').trim();
        let passed = false;
        if (rule.expected !== undefined) passed = actualVal === rule.expected;
        else if (Array.isArray(rule.oneOf)) passed = rule.oneOf.includes(actualVal);
        else if (rule.contains) passed = actualVal.includes(rule.contains);
        else if (rule.notValue !== undefined) passed = actualVal !== rule.notValue;

        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: actualVal || 'empty',
        };
      }

      if (rule.type === 'cssPx') {
        const parsed = parseFloat(computed[rule.property]);
        const tol = rule.tolerance ?? 1;
        const passed = !Number.isNaN(parsed) && Math.abs(parsed - rule.expected) <= tol;
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: Number.isNaN(parsed) ? 'auto' : `${parsed}px`,
        };
      }

      if (rule.type === 'cssMin') {
        const parsed = parseFloat(computed[rule.property]);
        const passed = !Number.isNaN(parsed) && parsed >= rule.min;
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: Number.isNaN(parsed) ? computed[rule.property] : String(parsed),
        };
      }

      if (rule.type === 'trackCount') {
        const tracks = parseTracks(computed[rule.property]);
        let passed = tracks.length === rule.expectedCount;
        if (passed && rule.equalTracks && tracks.length > 1) {
          const first = tracks[0];
          passed = tracks.every((t) => Math.abs(t - first) <= 2);
        }
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: `${tracks.length} tracks`,
        };
      }

      if (rule.type === 'trackRatio') {
        const tracks = parseTracks(computed.gridTemplateColumns);
        const tol = rule.tolerance ?? 0.15;
        if (tracks.length < 2 || tracks[0] === 0) {
          return {
            id: rule.id,
            label: rule.label,
            passed: false,
            actual: `${tracks.length} tracks`,
          };
        }
        const ratio = tracks[1] / tracks[0];
        const passed = Math.abs(ratio - rule.ratio) <= tol;
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: `Ratio ${ratio.toFixed(2)}:1`,
        };
      }

      if (rule.type === 'sameWidthAs') {
        const targetEl = doc.querySelector(rule.targetSelector);
        if (!targetEl) {
          return { id: rule.id, label: rule.label, passed: false, actual: 'Missing target' };
        }
        const w1 = el.getBoundingClientRect().width;
        const w2 = targetEl.getBoundingClientRect().width;
        const passed = Math.abs(w1 - w2) <= (rule.tolerance ?? 2);
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: `${Math.round(w1)}px vs ${Math.round(w2)}px`,
        };
      }

      if (rule.type === 'rect') {
        const rect = el.getBoundingClientRect();
        let passed = true;
        let actual = `${Math.round(rect.width)}×${Math.round(rect.height)}px`;

        if (rule.width !== undefined) {
          passed = passed && Math.abs(rect.width - rule.width) <= (rule.tolerance ?? 1);
        }
        if (rule.maxWidth !== undefined) {
          passed = passed && rect.width <= rule.maxWidth + 0.5;
        }
        if (rule.insideParent) {
          const parent = doc.querySelector(rule.insideParent);
          if (!parent) {
            passed = false;
            actual = 'Missing parent';
          } else {
            const pRect = parent.getBoundingClientRect();
            const inside =
              rect.left >= pRect.left - 1 &&
              rect.right <= pRect.right + 1 &&
              rect.top >= pRect.top - 1 &&
              rect.bottom <= pRect.bottom + 1;
            passed = passed && inside;
            actual = inside ? 'Inside parent' : 'Overflowed parent bounds';
          }
        }
        return { id: rule.id, label: rule.label, passed, actual };
      }

      if (rule.type === 'transform') {
        const t = computed.transform;
        let passed = Boolean(t && t !== 'none');
        if (passed && rule.expects === 'rotate') {
          const match = t.match(/matrix\(([^)]+)\)/);
          if (match) {
            const nums = match[1].split(',').map((n) => parseFloat(n.trim()));
            passed = Math.abs(nums[1]) > 0.001 || Math.abs(nums[2]) > 0.001;
          }
        }
        return {
          id: rule.id,
          label: rule.label,
          passed,
          actual: t || 'none',
        };
      }

      return { id: rule.id, label: rule.label, passed: false, actual: 'Unknown rule' };
    } catch (err) {
      return {
        id: rule.id,
        label: rule.label,
        passed: false,
        actual: err?.message || 'Evaluation error',
      };
    }
  });

  const passedCount = results.filter((r) => r.passed).length;
  return {
    allPassed: results.length > 0 && passedCount === results.length,
    passedCount,
    totalCount: results.length,
    results,
  };
}
