import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdrService, ADR, Course } from '../../services/adr';

@Component({
  selector: 'app-adr-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './adr-detail.html',
  styleUrl: './adr-detail.scss',
})
export class AdrDetail implements OnInit {
  adr?: ADR;
  course?: Course;

  constructor(
    private route: ActivatedRoute,
    private adrService: AdrService,
  ) {}

  ngOnInit() {
    const courseId = this.route.snapshot.paramMap.get('courseId');
    const adrId = this.route.snapshot.paramMap.get('adrId');

    if (courseId && adrId) {
      this.course = this.adrService.getCourse(courseId);
      this.adr = this.adrService.getADR(courseId, adrId);
    }
  }
}
