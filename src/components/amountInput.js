'use client';

import { useState } from 'react';

const usd = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const fmt = (n) => '$' + usd.format(Math.round(n));

// Typed amount box that sits beside the calculator slider. Typing keeps only
// digits and reformats as you go; the payment and slider follow live. The value
// is clamped to min/max on blur or Enter. Typed values are not snapped to the
// slider step.
export default function AmountInput({ value, min, max, onChange }) {
  const [draft, setDraft] = useState(null);

  function clamp(n) {
    let next = n;
    if (Number.isFinite(min)) next = Math.max(min, next);
    if (Number.isFinite(max)) next = Math.min(max, next);
    return next;
  }

  function handleChange(e) {
    const digits = e.target.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 9);
    if (!digits) {
      setDraft('');
      return;
    }
    const n = Number(digits);
    setDraft(fmt(n));
    onChange(n);
  }

  function commit() {
    if (draft === null) return;
    const typed = Number(draft.replace(/\D/g, ''));
    onChange(clamp(draft ? typed : value));
    setDraft(null);
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="off"
      aria-label="Amount financed"
      className="amount-input text-flame weight-900"
      value={draft ?? fmt(value)}
      onChange={handleChange}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commit();
        }
      }}
    />
  );
}
