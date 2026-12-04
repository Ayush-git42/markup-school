import React, { useEffect, useMemo, useRef } from 'react';
import { buildSandboxDocument, evaluateSandbox } from '../utils/sandboxEvaluator';

/**
 * Isolated <iframe> sandbox that renders HTML + CSS (and optional JS)
 * and inspects DOM + getComputedStyle() after layout paints.
 */
export default function SandboxFrame({
  html = '',
  css = '',
  js = '',
  enableJs = false,
  validationRules = [],
  onEvaluate = null,
  title = 'Markup School Sandbox',
  heightClass = 'h-56',
}) {
  const iframeRef = useRef(null);
  const hasJs = Boolean(enableJs || (js && js.trim().length > 0));
  const srcDoc = useMemo(() => buildSandboxDocument(html, css, js), [html, css, js]);

  const runEvaluation = () => {
    if (!onEvaluate || !iframeRef.current) return;
    const report = evaluateSandbox(iframeRef.current, validationRules, css, html, js);
    onEvaluate(report);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      runEvaluation();
    }, 60);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcDoc, validationRules]);

  return (
    <div className={`w-full rounded-xl overflow-hidden border border-[#343D4B] bg-[#181c22] ${heightClass}`}>
      <iframe
        ref={iframeRef}
        title={title}
        srcDoc={srcDoc}
        sandbox={hasJs ? 'allow-scripts allow-same-origin' : 'allow-same-origin'}
        onLoad={() => {
          requestAnimationFrame(runEvaluation);
        }}
        className="w-full h-full border-0 bg-[#181c22]"
      />
    </div>
  );
}
