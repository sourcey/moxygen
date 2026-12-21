export function headingMarker(level: number, maximum = 6): string {
  return '#'.repeat(Math.min(Math.max(level, 1), maximum));
}

export function refLink(text: string, refid: string): string {
  return link(text, `{#ref ${refid} #}`);
}

export function link(text: string, href: string): string {
  return `[${text}](${href})`;
}

export function safeLink(text: string, href: string): string {
  const normalized = href.trim();
  return isSafeHref(normalized) ? link(text, normalized) : text;
}

export function isSafeHref(href: string): boolean {
  if (!href) return false;
  if (href.startsWith('#') || href.startsWith('/') || href.startsWith('./') || href.startsWith('../')) {
    return true;
  }
  if (/^(?:https?|ftp):\/\//i.test(href) || /^mailto:/i.test(href)) {
    return true;
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
    return false;
  }
  return true;
}

export const escape = {
  row(text: string): string {
    return text.replace(/\s*\|\s*$/, '');
  },

  cell(text: string): string {
    return text
      .replace(/^[\n]+|[\n]+$/g, '')
      .replace(/\|/g, '\\|')
      .replace(/\n/g, '<br/>');
  },
};
