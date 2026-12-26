'use strict';

function quantifierEnd(source, index) {
  const ch = source[index];
  if (ch === '+' || ch === '*' || ch === '?') return index + 1;
  if (ch !== '{') return index;
  const end = /^\{(\d+)(?:,(\d*))?\}/.exec(source.slice(index));
  return end ? index + end[0].length : index;
}

function hasRequiredRepetitions(source, index) {
  const quantifier = source.slice(index, quantifierEnd(source, index));
  if (!quantifier) return true;
  if (quantifier === '+' || /^\{\d/.test(quantifier)) {
    return quantifier !== '*' && quantifier !== '?' && !/^\{0(?:,|\})/.test(quantifier);
  }
  return false;
}

function extractAnchor(source) {
  if (typeof source !== 'string' || !source) return '';

  let depth = 0;
  let inClass = false;
  let boundary = source[0] === '^' || /[A-Za-z]/.test(source[0]);
  let best = '';

  for (let i = 0; i < source.length;) {
    const ch = source[i];
    if (ch === '\\') {
      const escaped = source[i + 1];
      if (depth === 0 && escaped === 's') {
        const quantifier = i + 2;
        const end = quantifierEnd(source, quantifier);
        boundary = hasRequiredRepetitions(source, quantifier);
        i = end;
        if (end > quantifier && source[i] === '?') i++;
      } else if (depth === 0 && escaped === 'b') {
        boundary = true;
        i += 2;
      } else {
        i += Math.min(2, source.length - i);
        if (depth === 0) boundary = false;
      }
      continue;
    }
    if (inClass) {
      if (ch === ']') inClass = false;
      i++;
      continue;
    }
    if (ch === '[') {
      inClass = true;
      boundary = false;
      i++;
      continue;
    }
    if (ch === '(') {
      depth++;
      boundary = false;
      i++;
      continue;
    }
    if (ch === ')') {
      depth = Math.max(0, depth - 1);
      boundary = false;
      i++;
      continue;
    }
    if (ch === '|' && depth === 0) return '';
    if (depth > 0) {
      i++;
      continue;
    }
    if (/[A-Za-z]/.test(ch)) {
      const start = i;
      while (/[A-Za-z]/.test(source[i] || '')) i++;
      let literal = source.slice(start, i);
      const end = quantifierEnd(source, i);
      if (end > i && !hasRequiredRepetitions(source, i)) literal = literal.slice(0, -1);
      if (boundary && literal.length >= 3 && literal.length > best.length) {
        best = literal.toLowerCase();
      }
      boundary = false;
      continue;
    }
    if (/\s/.test(ch)) {
      const quantifier = i + 1;
      const end = quantifierEnd(source, quantifier);
      boundary = hasRequiredRepetitions(source, quantifier);
      i = end;
      if (end > quantifier && source[i] === '?') i++;
      continue;
    }
    if (ch === '^' && i === 0) boundary = true;
    else if (ch !== '$') boundary = false;
    i++;
  }

  return best;
}

module.exports = extractAnchor;
