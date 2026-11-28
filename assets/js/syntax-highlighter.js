/**
 * SortingLab — Lightweight Client-Side Syntax Highlighter
 * Tokenizes and highlights Java, C, C++, Python, and JavaScript code.
 */

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const KEYWORDS = {
  java: new Set([
    'public', 'private', 'protected', 'static', 'final', 'void', 'class', 'interface',
    'return', 'if', 'else', 'for', 'while', 'break', 'continue', 'new', 'import',
    'package', 'this', 'super', 'null', 'true', 'false', 'int', 'boolean', 'double',
    'float', 'char', 'long', 'byte', 'short'
  ]),
  c: new Set([
    'void', 'int', 'bool', 'char', 'double', 'float', 'long', 'short', 'signed',
    'unsigned', 'sizeof', 'typedef', 'struct', 'union', 'enum', 'return', 'if',
    'else', 'for', 'while', 'break', 'continue', 'static', 'const', 'true', 'false',
    'NULL', 'free', 'malloc', 'calloc', 'realloc', 'include', 'define'
  ]),
  cpp: new Set([
    'void', 'int', 'bool', 'char', 'double', 'float', 'long', 'short', 'sizeof',
    'return', 'if', 'else', 'for', 'while', 'break', 'continue', 'static', 'const',
    'true', 'false', 'nullptr', 'class', 'struct', 'public', 'private', 'protected',
    'std', 'vector', 'utility', 'algorithm', 'iostream', 'auto', 'template', 'typename'
  ]),
  python: new Set([
    'def', 'return', 'if', 'else', 'elif', 'for', 'while', 'in', 'range', 'len',
    'None', 'True', 'False', 'and', 'or', 'not', 'is', 'break', 'continue', 'pass',
    'import', 'from', 'as', 'reversed', 'min', 'max', 'list', 'int', 'float', 'str', 'bool'
  ]),
  javascript: new Set([
    'function', 'return', 'if', 'else', 'for', 'while', 'const', 'let', 'var',
    'break', 'continue', 'export', 'import', 'default', 'new', 'true', 'false',
    'null', 'undefined', 'this', 'class', 'typeof', 'instanceof', 'Math', 'Array'
  ])
};

export function highlightCode(code, lang = 'javascript') {
  if (!code) return '';

  const langKey = KEYWORDS[lang] ? lang : 'javascript';
  const keywordSet = KEYWORDS[langKey];

  // Token pattern matching comments, strings, identifiers/keywords, numbers, and symbols
  const tokenRegex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b[A-Za-z_][A-Za-z0-9_]*\b)|(\b\d+(?:\.\d+)?\b)|([^\s\w]+)/g;

  return code.replace(tokenRegex, (match, comment, string, ident, number, symbol) => {
    if (comment) {
      return `<span class="syn-comment">${escapeHtml(comment)}</span>`;
    }
    if (string) {
      return `<span class="syn-string">${escapeHtml(string)}</span>`;
    }
    if (ident) {
      if (keywordSet.has(ident)) {
        return `<span class="syn-keyword">${escapeHtml(ident)}</span>`;
      }
      if (/^[A-Z][A-Za-z0-9_]*$/.test(ident)) {
        return `<span class="syn-type">${escapeHtml(ident)}</span>`;
      }
      return `<span class="syn-ident">${escapeHtml(ident)}</span>`;
    }
    if (number) {
      return `<span class="syn-number">${escapeHtml(number)}</span>`;
    }
    if (symbol) {
      return `<span class="syn-symbol">${escapeHtml(symbol)}</span>`;
    }
    return escapeHtml(match);
  });
}
