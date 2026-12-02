// Visuels : contenu HTML libre (schéma narratif, slides de méthode…).
export function renderViz(spec) {
  if (spec.t === 'html') return spec.html;
  return '';
}
export const renderVizList = (list) => (list || []).map((v) => `<div class="viz">${renderViz(v)}</div>`).join('');
