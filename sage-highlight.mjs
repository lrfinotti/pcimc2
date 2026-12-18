// MyST plugin: highlight Sage code cells as Python.
// The notebooks run on a Sage kernel, so their code cells get lang "sage",
// which the site theme's highlighter does not know (rendered as plain text).
// Sage syntax is Python, so we relabel those cells "python" at build time.

const sageAsPython = {
  name: 'Highlight Sage code as Python',
  stage: 'document',
  plugin: () => (tree) => {
    const visit = (node) => {
      if (node.type === 'code' && typeof node.lang === 'string' && node.lang.toLowerCase() === 'sage') {
        node.lang = 'python';
      }
      if (Array.isArray(node.children)) node.children.forEach(visit);
    };
    visit(tree);
  },
};

export default {
  name: 'Sage highlighting',
  transforms: [sageAsPython],
};
