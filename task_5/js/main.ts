interface MajorCredits {
  credits: number;
  _brand?: 'major';
}

interface MinorCredits {
  credits: number;
  _brand?: 'minor';
}

function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
  return { credits: subject1.credits + subject2.credits, _brand: 'major' };
}

function sumMinorCredits(subject1: MinorCredits, subject2: MinorCredits): MinorCredits {
  return { credits: subject1.credits + subject2.credits, _brand: 'minor' };
}

// Demo
const m1: MajorCredits = { credits: 3, _brand: 'major' };
const m2: MajorCredits = { credits: 4, _brand: 'major' };
const majorSum = sumMajorCredits(m1, m2);
console.log('Major sum', majorSum);

const n1: MinorCredits = { credits: 1, _brand: 'minor' };
const n2: MinorCredits = { credits: 2, _brand: 'minor' };
const minorSum = sumMinorCredits(n1, n2);
console.log('Minor sum', minorSum);
