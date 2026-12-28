# Energy Quiz (EP2_E1)

A playable copy of the exhibit. It is not linked from the tour yet.
Open `/digital-twin/energy-quiz/` to play it on its own (`?lang=en` starts in English).

## Adding it to the tour after approval
In `digital-twin/index.html`:

1. Before the tour scripts: `<script src="/digital-twin/energy-quiz/energy-quiz.js" defer></script>`
2. In `buildPanel()`, after the steps list:

```js
if (e.id === 'EP2_E1') {
  const b = el('button', 'play', lang === 'ar' ? 'العب الاختبار' : 'Play the quiz');
  b.type = 'button';
  b.onclick = () => EnergyQuiz.open({ base: '/digital-twin/energy-quiz/', lang, onClose() {} });
  panel.append(b);
}
```

Questions, answers and explanations are in `QUESTIONS` at the top of `energy-quiz.js`.
