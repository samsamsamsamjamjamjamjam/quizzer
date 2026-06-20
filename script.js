// Handle "Generate Quiz" click
document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generateBtn');
  const quizGrid = document.getElementById('quizGrid');

  generateBtn.addEventListener('click', () => {
    // Read checkbox states
    const wantMatching = document.getElementById('matchingCheckbox').checked;
    const wantFillBlank = document.getElementById('fillBlankCheckbox').checked;
    const wantTrueFalse = document.getElementById('trueFalseCheckbox').checked;

    // For now, ignore real text/file content and just show dummy questions
    quizGrid.innerHTML = ''; // clear previous results

    if (wantMatching) {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>Matching Questions</h3>
        <ol>
          <li>Term A — _____</li>
          <li>Term B — _____</li>
          <li>Term C — _____</li>
        </ol>
      `;
      quizGrid.appendChild(card);
    }

    if (wantFillBlank) {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>Fill in the Blank</h3>
        <ol>
          <li>The consideration in this contract is ________.</li>
          <li>The court held that ________ was liable.</li>
          <li>A valid offer requires ________.</li>
        </ol>
      `;
      quizGrid.appendChild(card);
    }

    if (wantTrueFalse) {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>True / False</h3>
        <ol>
          <li>Every contract must be in writing to be enforceable. (T/F)</li>
          <li>Subject matter jurisdiction can never be waived. (T/F)</li>
          <li>Consideration must always be monetary. (T/F)</li>
        </ol>
      `;
      quizGrid.appendChild(card);
    }

    // If no types selected, show a gentle message
    if (!wantMatching && !wantFillBlank && !wantTrueFalse) {
      quizGrid.innerHTML = '<p>Please select at least one question type.</p>';
    }
  });
});