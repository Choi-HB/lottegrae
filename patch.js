const fs = require('fs');
const content = fs.readFileSync('src/components/LottoAnimationModal.tsx', 'utf8');

const replaced = content.replace(
  /<AnimatePresence>\s*\{stage === 'drawing' && \(\s*<motion\.div\s*key="current-combo"\s*className="flex gap-2 h-10"\s*initial=\{\{ opacity: 0 \}\}\s*animate=\{\{ opacity: 1 \}\}\s*exit=\{\{ opacity: 0 \}\}\s*>/,
  `{stage === 'drawing' && (
                <motion.div
                  key="current-combo"
                  className="flex gap-2 h-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >`
).replace(
  /<\/motion\.div>\s*\)\}\s*<\/AnimatePresence>/,
  `</motion.div>\n              )}`
);

fs.writeFileSync('src/components/LottoAnimationModal.tsx', replaced);
