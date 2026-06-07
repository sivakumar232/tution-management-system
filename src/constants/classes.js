// Grade definitions for the tuition centre
export const GRADES = [
  { id: 1,  label: 'Grade 1',  short: 'G1'  },
  { id: 2,  label: 'Grade 2',  short: 'G2'  },
  { id: 3,  label: 'Grade 3',  short: 'G3'  },
  { id: 4,  label: 'Grade 4',  short: 'G4'  },
  { id: 5,  label: 'Grade 5',  short: 'G5'  },
  { id: 6,  label: 'Grade 6',  short: 'G6'  },
  { id: 7,  label: 'Grade 7',  short: 'G7'  },
  { id: 8,  label: 'Grade 8',  short: 'G8'  },
  { id: 9,  label: 'Grade 9',  short: 'G9'  },
  { id: 10, label: 'Grade 10', short: 'G10' },
];

export const getGradeById = (id) =>
  GRADES.find((g) => g.id === Number(id)) || null;
