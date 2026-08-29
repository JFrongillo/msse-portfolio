import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdrService, Course } from '../../services/adr';

@Component({
  selector: 'app-courses',
  imports: [CommonModule, RouterLink],
  templateUrl: './courses.html',
  styleUrl: './courses.scss',
})
export class Courses implements OnInit {
  courses: Course[] = [];

  constructor(private adrService: AdrService) {}

  ngOnInit() {
    this.courses = this.adrService.getCourses();
  }
}
