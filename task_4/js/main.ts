import { Subjects } from './subjects/Teacher';
import './subjects/Subject';
import { Subjects as SCpp } from './subjects/Cpp';
import { Subjects as SJava } from './subjects/Java';
import { Subjects as SReact } from './subjects/React';

// create and export constants
export const cpp = new SCpp.Cpp();
export const java = new SJava.Java();
export const react = new SReact.React();

export const cTeacher: SCpp.Teacher = {
  firstName: 'Celine',
  lastName: 'T',
  experienceTeachingC: 10
};

console.log('C++');
cpp.setTeacher(cTeacher);
console.log(cpp.getRequirements());
console.log(cpp.getAvailableTeacher());

console.log('Java');
java.setTeacher(cTeacher as any);
console.log(java.getRequirements());
console.log(java.getAvailableTeacher());

console.log('React');
react.setTeacher(cTeacher as any);
console.log(react.getRequirements());
console.log(react.getAvailableTeacher());
