// Semester 05 theory papers. Times are local to India.
const THEORY_EXAMS=[
 ['BS','5964','2027-01-07'],
 ['ML','5937','2027-01-08'],
 ['SE','5928','2027-01-09'],
 ['CN','5962','2027-01-11'],
 ['DB','5963','2027-01-13'],
 ['ERP','5965','2027-01-14']
].map(([id,paper,date])=>({
 id,paper,date,
 start:Date.parse(date+'T10:00:00+05:30'),
 end:Date.parse(date+'T13:00:00+05:30')
}));
