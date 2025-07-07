import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import { saveAs } from 'file-saver';

export const exportToWord = async (questionPaper, subjects) => {
  const subjectNames = questionPaper.subjectIds
    .map(id => subjects.find(s => s.id === id)?.name)
    .filter(Boolean)
    .join(', ');

  // Group questions by their original question (for subdivisions)
  const groupedQuestions = {};
  let questionCounter = 1;

  questionPaper.questions.forEach(question => {
    if (question.isSubdivision) {
      const parentId = question.parentQuestionId;
      if (!groupedQuestions[parentId]) {
        groupedQuestions[parentId] = {
          questionNumber: questionCounter++,
          originalQuestion: question,
          subdivisions: []
        };
      }
      groupedQuestions[parentId].subdivisions.push(question);
    } else {
      groupedQuestions[question.id] = {
        questionNumber: questionCounter++,
        originalQuestion: question,
        subdivisions: []
      };
    }
  });

  // Sort subdivisions by index
  Object.values(groupedQuestions).forEach(group => {
    group.subdivisions.sort((a, b) => a.subdivisionIndex - b.subdivisionIndex);
  });

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // Header
          new Paragraph({
            children: [
              new TextRun({
                text: questionPaper.title,
                bold: true,
                size: 32,
              }),
            ],
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),

          // Subject and marks info
          new Paragraph({
            children: [
              new TextRun({
                text: `Subject(s): ${subjectNames}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: `Total Marks: ${questionPaper.totalMarks}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: `Time: 3 Hours`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 400 },
          }),

          // Instructions
          new Paragraph({
            children: [
              new TextRun({
                text: "Instructions:",
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: "• Answer all questions",
                size: 22,
              }),
            ],
            spacing: { after: 100 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: "• All questions carry marks as indicated",
                size: 22,
              }),
            ],
            spacing: { after: 100 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: "• Questions with subdivisions must be answered completely",
                size: 22,
              }),
            ],
            spacing: { after: 400 },
          }),

          // Questions organized by marks with proper formatting
          ...[2, 4, 8, 16].flatMap((marks) => {
            const questionsForMarks = Object.values(groupedQuestions).filter(group => {
              if (group.subdivisions.length > 0) {
                return group.subdivisions[0].marks === marks;
              }
              return group.originalQuestion.marks === marks;
            });

            if (questionsForMarks.length === 0) return [];

            return [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `PART ${marks === 2 ? 'A' : marks === 4 ? 'B' : marks === 8 ? 'C' : 'D'}`,
                    bold: true,
                    size: 26,
                  }),
                ],
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 400, after: 300 },
              }),

              ...questionsForMarks.flatMap((group) => {
                const question = group.originalQuestion;
                const hasSubdivisions = group.subdivisions.length > 0;

                if (hasSubdivisions) {
                  // Question with subdivisions
                  return [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: `${group.questionNumber}. `,
                          bold: true,
                          size: 22,
                        }),
                        new TextRun({
                          text: question.question,
                          size: 22,
                        }),
                      ],
                      spacing: { after: 200 },
                    }),

                    // Subdivisions
                    ...group.subdivisions.map((subdivision, index) => {
                      const romanNumerals = ['i', 'ii', 'iii', 'iv', 'v'];
                      return new Paragraph({
                        children: [
                          new TextRun({
                            text: `    ${romanNumerals[index] || `part${index + 1}`}) `,
                            bold: true,
                            size: 20,
                          }),
                          new TextRun({
                            text: `${subdivision.question}`,
                            size: 20,
                          }),
                        ],
                        spacing: { after: 150 },
                      });
                    }),

                    new Paragraph({
                      children: [new TextRun({ text: "", size: 12 })],
                      spacing: { after: 200 },
                    }),
                  ];
                } else {
                  // Single question
                  return [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: `${group.questionNumber}. `,
                          bold: true,
                          size: 22,
                        }),
                        new TextRun({
                          text: question.question,
                          size: 22,
                        }),
                      ],
                      spacing: { after: 300 },
                    }),
                  ];
                }
              }),
            ];
          }),

          // Footer with generation info
          new Paragraph({
            children: [
              new TextRun({
                text: `Generated on ${new Date().toLocaleDateString()} using QuestionCraft AI`,
                italics: true,
                size: 18,
                color: "666666",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 600 },
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `${questionPaper.title.replace(/[^a-z0-9]/gi, '_')}_${new Date().toISOString().split('T')[0]}.docx`;
  saveAs(blob, fileName);
};

export const exportMultipleSetsToWord = async (questionPapers, subjects) => {
  const subjectNames = questionPapers[0].subjectIds
    .map(id => subjects.find(s => s.id === id)?.name)
    .filter(Boolean)
    .join(', ');

  const sections = questionPapers.map((questionPaper, setIndex) => {
    // Group questions by their original question (for subdivisions)
    const groupedQuestions = {};
    let questionCounter = 1;

    questionPaper.questions.forEach(question => {
      if (question.isSubdivision) {
        const parentId = question.parentQuestionId;
        if (!groupedQuestions[parentId]) {
          groupedQuestions[parentId] = {
            questionNumber: questionCounter++,
            originalQuestion: question,
            subdivisions: []
          };
        }
        groupedQuestions[parentId].subdivisions.push(question);
      } else {
        groupedQuestions[question.id] = {
          questionNumber: questionCounter++,
          originalQuestion: question,
          subdivisions: []
        };
      }
    });

    // Sort subdivisions by index
    Object.values(groupedQuestions).forEach(group => {
      group.subdivisions.sort((a, b) => a.subdivisionIndex - b.subdivisionIndex);
    });

    return {
      properties: {
        page: {
          pageNumbers: {
            start: 1,
            formatType: "decimal",
          },
        },
      },
      children: [
        // Header for each set
        new Paragraph({
          children: [
            new TextRun({
              text: questionPaper.title,
              bold: true,
              size: 32,
            }),
          ],
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
        }),

        // Subject and marks info
        new Paragraph({
          children: [
            new TextRun({
              text: `Subject(s): ${subjectNames}`,
              bold: true,
              size: 24,
            }),
          ],
          spacing: { after: 200 },
        }),

        new Paragraph({
          children: [
            new TextRun({
              text: `Total Marks: ${questionPaper.totalMarks}`,
              bold: true,
              size: 24,
            }),
          ],
          spacing: { after: 200 },
        }),

        new Paragraph({
          children: [
            new TextRun({
              text: `Time: 3 Hours`,
              bold: true,
              size: 24,
            }),
          ],
          spacing: { after: 400 },
        }),

        // Instructions (only for first set)
        ...(setIndex === 0 ? [
          new Paragraph({
            children: [
              new TextRun({
                text: "Instructions:",
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: "• Answer all questions",
                size: 22,
              }),
            ],
            spacing: { after: 100 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: "• All questions carry marks as indicated",
                size: 22,
              }),
            ],
            spacing: { after: 100 },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: "• Questions with subdivisions must be answered completely",
                size: 22,
              }),
            ],
            spacing: { after: 400 },
          }),
        ] : []),

        // Questions organized by marks with proper formatting
        ...[2, 4, 8, 16].flatMap((marks) => {
          const questionsForMarks = Object.values(groupedQuestions).filter(group => {
            if (group.subdivisions.length > 0) {
              return group.subdivisions[0].marks === marks;
            }
            return group.originalQuestion.marks === marks;
          });

          if (questionsForMarks.length === 0) return [];

          return [
            new Paragraph({
              children: [
                new TextRun({
                  text: `PART ${marks === 2 ? 'A' : marks === 4 ? 'B' : marks === 8 ? 'C' : 'D'}`,
                  bold: true,
                  size: 26,
                }),
              ],
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 400, after: 300 },
            }),

            ...questionsForMarks.flatMap((group) => {
              const question = group.originalQuestion;
              const hasSubdivisions = group.subdivisions.length > 0;

              if (hasSubdivisions) {
                // Question with subdivisions
                return [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: `${group.questionNumber}. `,
                        bold: true,
                        size: 22,
                      }),
                      new TextRun({
                        text: question.question,
                        size: 22,
                      }),
                    ],
                    spacing: { after: 200 },
                  }),

                  // Subdivisions
                  ...group.subdivisions.map((subdivision, index) => {
                    const romanNumerals = ['i', 'ii', 'iii', 'iv', 'v'];
                    return new Paragraph({
                      children: [
                        new TextRun({
                          text: `    ${romanNumerals[index] || `part${index + 1}`}) `,
                          bold: true,
                          size: 20,
                        }),
                        new TextRun({
                          text: `${subdivision.question}`,
                          size: 20,
                        }),
                      ],
                      spacing: { after: 150 },
                    });
                  }),

                  new Paragraph({
                    children: [new TextRun({ text: "", size: 12 })],
                    spacing: { after: 200 },
                  }),
                ];
              } else {
                // Single question
                return [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: `${group.questionNumber}. `,
                        bold: true,
                        size: 22,
                      }),
                      new TextRun({
                        text: question.question,
                        size: 22,
                      }),
                    ],
                    spacing: { after: 300 },
                  }),
                ];
              }
            }),
          ];
        }),

        // Footer with generation info
        new Paragraph({
          children: [
            new TextRun({
              text: `Generated on ${new Date().toLocaleDateString()} using QuestionCraft AI`,
              italics: true,
              size: 18,
              color: "666666",
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { before: 600 },
        }),
      ],
    };
  });

  const doc = new Document({
    sections: sections,
  });

  const blob = await Packer.toBlob(doc);
  const baseTitle = questionPapers[0].title.replace(/ - Set [A-Z]$/, '');
  const fileName = `${baseTitle.replace(/[^a-z0-9]/gi, '_')}_All_Sets_${new Date().toISOString().split('T')[0]}.docx`;
  saveAs(blob, fileName);
};