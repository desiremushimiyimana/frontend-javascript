export namespace Subjects {
  export class Subject {
    protected teacher: Teacher | null = null;
    setTeacher(t: Teacher) {
      this.teacher = t;
    }
  }
}
