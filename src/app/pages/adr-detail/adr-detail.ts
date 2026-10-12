import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AdrService, ADR, Course } from '../../services/adr';

@Component({
  selector: 'app-adr-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './adr-detail.html',
  styleUrl: './adr-detail.scss',
})
export class AdrDetail implements OnInit, AfterViewInit {
  @ViewChild('pdfPages') private pdfPages?: ElementRef<HTMLDivElement>;

  adr?: ADR;
  course?: Course;
  isPdfLoading = false;
  pdfError?: string;
  private pdfUrl?: string;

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
      this.pdfUrl = this.adr?.pdfUrl;
    }
  }

  ngAfterViewInit(): void {
    const pdfUrl = this.pdfUrl;
    if (pdfUrl) {
      queueMicrotask(() => void this.renderPdf(pdfUrl));
    }
  }

  private async renderPdf(url: string): Promise<void> {
    const container = this.pdfPages?.nativeElement;
    if (!container) return;

    this.isPdfLoading = true;
    try {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = '/assets/pdfjs/pdf.worker.min.mjs';
      const pdf = await pdfjs.getDocument({ url }).promise;
      const outputScale = window.devicePixelRatio || 1;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = Math.max(
          0.1,
          Math.min((container.clientWidth - 32) / baseViewport.width, 1.5),
        );
        const viewport = page.getViewport({ scale });
        const renderViewport = page.getViewport({ scale: scale * outputScale });
        const canvas = document.createElement('canvas');

        canvas.width = Math.ceil(renderViewport.width);
        canvas.height = Math.ceil(renderViewport.height);
        canvas.style.flex = '0 0 auto';
        canvas.style.width = `${viewport.width}px`;
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', `Page ${pageNumber} of ${pdf.numPages}`);
        container.appendChild(canvas);

        await page.render({ canvas, viewport: renderViewport }).promise;
      }
    } catch {
      this.pdfError = 'The PDF could not be displayed. Use the link above to open or download it.';
    } finally {
      this.isPdfLoading = false;
    }
  }
}
