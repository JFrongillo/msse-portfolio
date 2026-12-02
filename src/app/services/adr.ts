import { Injectable } from '@angular/core';

export interface ADR {
  id: string;
  title: string;
  courseId: string;
  date?: string;
  status?: 'draft' | 'accepted' | 'superseded';
  context?: string;
  decision?: string;
  consequences?: string;
  alternatives?: string;
  pdfUrl?: string;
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
      adrs: [
        {
          id: 'MSSE601-ADR-software-quality-test-plan',
          title: 'Kickstarters Software Quality Test Plan',
          courseId: 'msse601',
          pdfUrl: '/pdfs/MSSE601_ADR_TestPlanArchitecture.pdf',
        },
      ],
    },
    {
      id: 'msse610',
      code: 'MSSE 610',
      name: 'Software Architecture & Design',
      term: 'Fall 2026',
      adrs: [
        {
          id: 'MSSE610-ADR-separate-physical-inventory-from-rental-availability',
          title: 'Separate Physical Inventory from Rental Availability',
          courseId: 'msse610',
          pdfUrl: '/pdfs/MSSE610_ADR_SeparatePhysicalInventoryfromRentalAvailability.pdf',
        },
      ],
    },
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
