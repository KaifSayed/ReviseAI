// Download utilities for exporting content

export const downloadAsText = (content, filename) => {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const downloadSummary = (data) => {
  if (!data) return;
  
  const content = `
ReviseAI - Summary
==================

File: ${data.name}
Generated: ${new Date().toLocaleString()}

Summary:
--------
${data.summary}

Keywords:
---------
${data.keywords?.join(', ')}

Reading Time: ${data.readingTime} minutes
Word Count: ${data.wordCount} words
`;
  
  downloadAsText(content, `${data.name}_summary.txt`);
};

export const downloadQuiz = (data) => {
  if (!data || !data.quiz) return;
  
  let content = `
ReviseAI - Quiz
===============

File: ${data.name}
Generated: ${new Date().toLocaleString()}

Questions:
----------

`;
  
  data.quiz.forEach((q, index) => {
    content += `${index + 1}. ${q.question}\n`;
    q.options.forEach((option, i) => {
      content += `   ${String.fromCharCode(65 + i)}. ${option}\n`;
    });
    content += `   Correct Answer: ${String.fromCharCode(65 + q.correctAnswer)}\n\n`;
  });
  
  downloadAsText(content, `${data.name}_quiz.txt`);
};

export const downloadNotes = (data) => {
  if (!data) return;
  
  const content = `
ReviseAI - Study Notes
======================

File: ${data.name}
Generated: ${new Date().toLocaleString()}

Notes:
------
${data.notes}

Keywords:
---------
${data.keywords?.join(', ')}
`;
  
  downloadAsText(content, `${data.name}_notes.txt`);
};

export const downloadAll = (data) => {
  if (!data) return;
  
  const content = `
ReviseAI - Complete Study Package
==================================

File: ${data.name}
Generated: ${new Date().toLocaleString()}
Reading Time: ${data.readingTime} minutes
Word Count: ${data.wordCount} words

SUMMARY
=======
${data.summary}

KEYWORDS
========
${data.keywords?.join(', ')}

STUDY NOTES
===========
${data.notes}

QUIZ
====
${data.quiz?.map((q, index) => `
${index + 1}. ${q.question}
${q.options.map((opt, i) => `   ${String.fromCharCode(65 + i)}. ${opt}`).join('\n')}
   Correct Answer: ${String.fromCharCode(65 + q.correctAnswer)}
`).join('\n')}
`;
  
  downloadAsText(content, `${data.name}_complete.txt`);
};
