// Sample data for the Question Paper Generator
export const sampleSubjects = [
  {
    id: 'math_001',
    name: 'Mathematics',
    description: 'Advanced Mathematics covering Calculus, Algebra, and Statistics',
    userId: 'sample_user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'physics_001',
    name: 'Physics',
    description: 'Classical and Modern Physics including Mechanics, Thermodynamics, and Quantum Physics',
    userId: 'sample_user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'chemistry_001',
    name: 'Chemistry',
    description: 'Organic, Inorganic, and Physical Chemistry fundamentals',
    userId: 'sample_user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'cs_001',
    name: 'Computer Science',
    description: 'Programming, Data Structures, Algorithms, and Software Engineering',
    userId: 'sample_user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const sampleQuestions = [
  // Mathematics Questions - Expanded
  {
    id: 'q_math_001',
    subjectId: 'math_001',
    question: 'Find the derivative of f(x) = 3x² + 2x - 5',
    marks: 2,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_002',
    subjectId: 'math_001',
    question: 'Solve the integral ∫(2x + 3)dx from 0 to 2',
    marks: 4,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_003',
    subjectId: 'math_001',
    question: 'Prove that the sum of first n natural numbers is n(n+1)/2 using mathematical induction',
    marks: 8,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_004',
    subjectId: 'math_001',
    question: 'Derive the formula for the area of a circle using integration and explain the geometric interpretation',
    marks: 16,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_005',
    subjectId: 'math_001',
    question: 'Calculate the mean and standard deviation of the dataset: 12, 15, 18, 20, 25, 30',
    marks: 4,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_006',
    subjectId: 'math_001',
    question: 'What is the value of sin(π/4)?',
    marks: 2,
    importance: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_007',
    subjectId: 'math_001',
    question: 'Find the limit of (x² - 4)/(x - 2) as x approaches 2',
    marks: 2,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_008',
    subjectId: 'math_001',
    question: 'Solve the differential equation dy/dx = 2x + 3',
    marks: 4,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_009',
    subjectId: 'math_001',
    question: 'Find the equation of the tangent line to y = x³ - 2x² + 1 at x = 1',
    marks: 4,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_010',
    subjectId: 'math_001',
    question: 'Evaluate the double integral ∫∫(x + y)dxdy over the region R = [0,1] × [0,2]',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_011',
    subjectId: 'math_001',
    question: 'Derive and apply the method of Lagrange multipliers to find extrema of multivariable functions subject to constraints',
    marks: 16,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_012',
    subjectId: 'math_001',
    question: 'What is the determinant of a 2×2 matrix [[a,b],[c,d]]?',
    marks: 2,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_013',
    subjectId: 'math_001',
    question: 'Find the eigenvalues and eigenvectors of the matrix [[3,1],[0,2]]',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_014',
    subjectId: 'math_001',
    question: 'Prove the fundamental theorem of calculus and discuss its applications in real analysis',
    marks: 16,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_math_015',
    subjectId: 'math_001',
    question: 'Calculate the probability of getting exactly 3 heads in 5 coin tosses',
    marks: 2,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Physics Questions - Expanded
  {
    id: 'q_physics_001',
    subjectId: 'physics_001',
    question: 'State Newton\'s second law of motion',
    marks: 2,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_002',
    subjectId: 'physics_001',
    question: 'Calculate the kinetic energy of a 5kg object moving at 10 m/s',
    marks: 4,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_003',
    subjectId: 'physics_001',
    question: 'Derive the equation for projectile motion and find the maximum range',
    marks: 8,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_004',
    subjectId: 'physics_001',
    question: 'Explain the photoelectric effect and derive Einstein\'s photoelectric equation. Discuss its significance in quantum mechanics',
    marks: 16,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_005',
    subjectId: 'physics_001',
    question: 'What is the unit of electric field intensity?',
    marks: 2,
    importance: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_006',
    subjectId: 'physics_001',
    question: 'Explain the working principle of a transformer with a neat diagram',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_007',
    subjectId: 'physics_001',
    question: 'Define momentum and state the law of conservation of momentum',
    marks: 2,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_008',
    subjectId: 'physics_001',
    question: 'Calculate the escape velocity from Earth\'s surface',
    marks: 4,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_009',
    subjectId: 'physics_001',
    question: 'Derive the wave equation and explain the properties of electromagnetic waves',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_010',
    subjectId: 'physics_001',
    question: 'Explain Schrödinger\'s equation and its applications in quantum mechanics. Derive solutions for simple systems',
    marks: 16,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_011',
    subjectId: 'physics_001',
    question: 'What is the speed of light in vacuum?',
    marks: 2,
    importance: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_012',
    subjectId: 'physics_001',
    question: 'Explain the concept of electric potential and calculate the potential due to a point charge',
    marks: 4,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_013',
    subjectId: 'physics_001',
    question: 'Derive the laws of thermodynamics and explain their applications in heat engines',
    marks: 16,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_014',
    subjectId: 'physics_001',
    question: 'Explain the concept of interference and derive the conditions for constructive and destructive interference',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_physics_015',
    subjectId: 'physics_001',
    question: 'State Ohm\'s law and calculate resistance in series and parallel circuits',
    marks: 4,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Chemistry Questions - Expanded
  {
    id: 'q_chem_001',
    subjectId: 'chemistry_001',
    question: 'What is the molecular formula of benzene?',
    marks: 2,
    importance: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_002',
    subjectId: 'chemistry_001',
    question: 'Balance the chemical equation: C₂H₆ + O₂ → CO₂ + H₂O',
    marks: 4,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_003',
    subjectId: 'chemistry_001',
    question: 'Explain the mechanism of SN1 and SN2 reactions with suitable examples',
    marks: 8,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_004',
    subjectId: 'chemistry_001',
    question: 'Derive the rate law for a first-order reaction and explain how to determine the rate constant experimentally',
    marks: 16,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_005',
    subjectId: 'chemistry_001',
    question: 'Name the IUPAC name of CH₃-CH₂-CH(CH₃)-CH₃',
    marks: 2,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_006',
    subjectId: 'chemistry_001',
    question: 'Explain the concept of hybridization with examples of sp, sp², and sp³ hybridization',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_007',
    subjectId: 'chemistry_001',
    question: 'What is Avogadro\'s number?',
    marks: 2,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_008',
    subjectId: 'chemistry_001',
    question: 'Calculate the molarity of a solution containing 5.85g of NaCl in 250ml of solution',
    marks: 4,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_009',
    subjectId: 'chemistry_001',
    question: 'Explain the periodic trends in atomic radius, ionization energy, and electronegativity',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_010',
    subjectId: 'chemistry_001',
    question: 'Derive the molecular orbital theory and explain bonding in diatomic molecules like O₂ and N₂',
    marks: 16,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_011',
    subjectId: 'chemistry_001',
    question: 'Define pH and calculate the pH of a 0.1M HCl solution',
    marks: 4,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_012',
    subjectId: 'chemistry_001',
    question: 'What is the oxidation state of sulfur in H₂SO₄?',
    marks: 2,
    importance: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_013',
    subjectId: 'chemistry_001',
    question: 'Explain the thermodynamics of chemical reactions and derive the Gibbs free energy equation',
    marks: 16,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_014',
    subjectId: 'chemistry_001',
    question: 'Describe the structure and properties of coordination compounds with examples',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_chem_015',
    subjectId: 'chemistry_001',
    question: 'Explain the concept of resonance in organic chemistry with benzene as an example',
    marks: 4,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },

  // Computer Science Questions - Expanded
  {
    id: 'q_cs_001',
    subjectId: 'cs_001',
    question: 'What is the time complexity of binary search?',
    marks: 2,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_002',
    subjectId: 'cs_001',
    question: 'Write a function to reverse a linked list in Python or Java',
    marks: 4,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_003',
    subjectId: 'cs_001',
    question: 'Explain the differences between stack and queue data structures with their applications',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_004',
    subjectId: 'cs_001',
    question: 'Design and implement a complete database schema for an e-commerce system. Include normalization, indexing strategies, and query optimization techniques',
    marks: 16,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_005',
    subjectId: 'cs_001',
    question: 'What does OOP stand for?',
    marks: 2,
    importance: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_006',
    subjectId: 'cs_001',
    question: 'Implement the quicksort algorithm and analyze its best, average, and worst-case time complexities',
    marks: 8,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_007',
    subjectId: 'cs_001',
    question: 'Define Big O notation and give examples',
    marks: 2,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_008',
    subjectId: 'cs_001',
    question: 'Implement a binary search tree with insertion, deletion, and search operations',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_009',
    subjectId: 'cs_001',
    question: 'Explain the concept of dynamic programming with the fibonacci sequence example',
    marks: 4,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_010',
    subjectId: 'cs_001',
    question: 'Design a distributed system architecture for a social media platform. Include scalability, consistency, and fault tolerance considerations',
    marks: 16,
    importance: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_011',
    subjectId: 'cs_001',
    question: 'What is the difference between HTTP and HTTPS?',
    marks: 2,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_012',
    subjectId: 'cs_001',
    question: 'Implement a hash table with collision resolution using chaining',
    marks: 4,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_013',
    subjectId: 'cs_001',
    question: 'Explain the principles of machine learning and implement a simple linear regression algorithm',
    marks: 16,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_014',
    subjectId: 'cs_001',
    question: 'Describe the software development lifecycle and explain different methodologies like Agile and Waterfall',
    marks: 8,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_015',
    subjectId: 'cs_001',
    question: 'What is the purpose of version control systems like Git?',
    marks: 2,
    importance: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_016',
    subjectId: 'cs_001',
    question: 'Implement Dijkstra\'s algorithm for finding shortest paths in a weighted graph',
    marks: 8,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_017',
    subjectId: 'cs_001',
    question: 'Explain the concept of recursion and implement the Tower of Hanoi problem',
    marks: 4,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'q_cs_018',
    subjectId: 'cs_001',
    question: 'Design and implement a complete web application using modern frameworks. Include frontend, backend, and database components',
    marks: 16,
    importance: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const sampleUser = {
  id: 'sample_user',
  email: 'demo@questioncraft.com',
  name: 'Demo User',
  password: 'demo123',
  createdAt: new Date().toISOString()
};

// Function to populate localStorage with sample data
export const populateSampleData = () => {
  // Add sample user
  const users = JSON.parse(localStorage.getItem('qpg_users') || '[]');
  if (!users.find(u => u.id === 'sample_user')) {
    users.push(sampleUser);
    localStorage.setItem('qpg_users', JSON.stringify(users));
  }

  // Add sample subjects
  const subjects = JSON.parse(localStorage.getItem('qpg_subjects') || '[]');
  const existingSubjectIds = subjects.map(s => s.id);
  const newSubjects = sampleSubjects.filter(s => !existingSubjectIds.includes(s.id));
  if (newSubjects.length > 0) {
    subjects.push(...newSubjects);
    localStorage.setItem('qpg_subjects', JSON.stringify(subjects));
  }

  // Add sample questions
  const questions = JSON.parse(localStorage.getItem('qpg_questions') || '[]');
  const existingQuestionIds = questions.map(q => q.id);
  const newQuestions = sampleQuestions.filter(q => !existingQuestionIds.includes(q.id));
  if (newQuestions.length > 0) {
    questions.push(...newQuestions);
    localStorage.setItem('qpg_questions', JSON.stringify(questions));
  }

  return {
    subjects: newSubjects.length,
    questions: newQuestions.length
  };
};

// Function to clear all sample data
export const clearSampleData = () => {
  const subjects = JSON.parse(localStorage.getItem('qpg_subjects') || '[]');
  const questions = JSON.parse(localStorage.getItem('qpg_questions') || '[]');
  const users = JSON.parse(localStorage.getItem('qpg_users') || '[]');

  const filteredSubjects = subjects.filter(s => s.userId !== 'sample_user');
  const filteredQuestions = questions.filter(q => !sampleQuestions.find(sq => sq.id === q.id));
  const filteredUsers = users.filter(u => u.id !== 'sample_user');

  localStorage.setItem('qpg_subjects', JSON.stringify(filteredSubjects));
  localStorage.setItem('qpg_questions', JSON.stringify(filteredQuestions));
  localStorage.setItem('qpg_users', JSON.stringify(filteredUsers));
};