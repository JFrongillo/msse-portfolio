import { Injectable } from '@angular/core';

export interface ADR {
  id: string;
  title: string;
  courseId: string;
  date: string;
  status: 'draft' | 'accepted' | 'superseded';
  context: string;
  decision: string;
  consequences: string;
  alternatives?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  term: string;
  adrs: ADR[];
}

@Injectable({
  providedIn: 'root',
})
export class AdrService {
  private courses: Course[] = [
    {
      id: 'msse601',
      code: 'MSSE 601',
      name: 'Software Engineering Foundations',
      term: 'Fall 2026',
      adrs: 
      [
        // {
        //   id: 'MSSE601-ADR-lifecycle-choice',
        //   title: 'Development Lifecycle Choice',
        //   courseId: 'msse601',
        //   date: '2026-08-28',
        //   status: 'accepted',
        //   context:
        //     'Our team needed to select a software development lifecycle methodology for a project involving uncertain requirements and the need for rapid feedback cycles.',
        //   decision:
        //     'We decided to adopt an Agile methodology with two-week sprints, daily standups, and iterative delivery.',
        //   consequences:
        //     'This choice allowed us to adapt quickly to changing requirements and maintain regular communication with stakeholders. The sprint structure provided clear checkpoints for delivery and retrospectives. However, it required more frequent meetings and continuous stakeholder engagement.',
        //   alternatives:
        //     'We considered Waterfall for its structured approach and predictability, but rejected it due to requirement uncertainty. We also evaluated Kanban, but preferred the time-boxed structure of Scrum sprints.',
        // },
      ],
    },
    // {
    //   id: 'msse610',
    //   code: 'MSSE 610',
    //   name: 'Software Architecture & Design',
    //   term: 'Spring 2027',
    //   adrs: [],
    // },
    // {
    //   id: 'msse620',
    //   code: 'MSSE 620',
    //   name: 'Cloud Computing',
    //   term: 'Fall 2027',
    //   adrs: [],
    // },
  ];

  getCourses(): Course[] {
    return this.courses;
  }

  getCourse(courseId: string): Course | undefined {
    return this.courses.find((c) => c.id === courseId);
  }

  getADR(courseId: string, adrId: string): ADR | undefined {
    const course = this.getCourse(courseId);
    return course?.adrs.find((adr) => adr.id === adrId);
  }

  getAllADRs(): ADR[] {
    return this.courses.flatMap((course) => course.adrs);
  }
}
