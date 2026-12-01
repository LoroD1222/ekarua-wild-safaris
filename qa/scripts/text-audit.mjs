import fs from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';

const root = 'reports/final-production-audit';
const source = path.join(root, 'source');
const layers = new Map();
const normalize = text => text.replace(/\s+/g, ' ').trim().replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"');
for (const file of (await fs.readdir(source)).filter(name => name.endsWith('.txt'))) {
  const code = await fs.readFile(path.join(source, file), 'utf8');
  const sf = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  function content(node) {
    if (ts.isJsxText(node)) return node.text;
    if (ts.isJsxExpression(node)) return node.expression && (ts.isStringLiteral(node.expression) || ts.isNoSubstitutionTemplateLiteral(node.expression)) ? node.expression.text : '';
    return node.children?.map(content).join('') || '';
  }
  function scan(node) {
    if (ts.isJsxElement(node) && (['p','h1','h2','h3'].includes(node.openingElement.tagName.getText(sf)) || (node.openingElement.tagName.getText(sf) === 'div' && /font-\['Sigmar:Regular'\]/.test(node.openingElement.getText(sf))))) {
      const id = node.openingElement.attributes.properties.find(prop => prop.name?.getText(sf) === 'data-node-id')?.initializer?.text;
      if (id && normalize(content(node))) layers.set(id, normalize(content(node)));
    }
    ts.forEachChild(node, scan);
  }
  scan(sf);
}
const canvas = await fs.readFile(path.join(source, 'canvas.xml'), 'utf8');
for (const [, id, text] of canvas.matchAll(/<text id="([^"]+)" name="([^"]+)"/g)) if (!layers.has(id)) layers.set(id, normalize(text));
await fs.writeFile(path.join(source,'text-layers.json'), JSON.stringify(Object.fromEntries(layers), null, 2));
const folder = process.argv[2] || '01-baseline';
const reports = JSON.parse(await fs.readFile(path.join(root,'evidence',folder,'report.json'), 'utf8'));
const checks = reports.filter(report => report.size === '1440x900').map(report => ({
  route: report.route,
  layers: report.text.filter(layer=>layer.node && layers.has(layer.node)).map(layer => ({
    ...layer,
    figma: layers.get(layer.node),
    result: normalize(layer.text) === layers.get(layer.node) ? 'match' : 'different',
  })),
}));
await fs.writeFile(path.join(root,folder+'-text.json'), JSON.stringify(checks,null,2));
for (const check of checks) {
  console.log(check.route, check.layers.length, check.layers.filter(layer=>layer.result==='different').map(layer=>({node:layer.node,figma:layer.figma,actual:layer.text})));
}
