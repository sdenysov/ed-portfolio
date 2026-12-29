import { Component, ChangeDetectionStrategy, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ProjectCaseStudyHeaderItem {
  text: string;
  value: string;
  href?: string;
}

export interface ProjectCaseStudyOverviewItem {
  text: string;
  value: string;
}

interface SplitChar {
  char: string;
  delay: number; // seconds
}

const TITLE_START = 0.2;
const CHAR_STAGGER = 0.02;

@Component({
  selector: 'app-project-case-study-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-case-study-header.component.html',
  styleUrl: './project-case-study-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectCaseStudyHeaderComponent implements OnChanges {
  @Input({ required: true }) projectTitle = '';
  @Input({ required: true }) overviewItem!: ProjectCaseStudyOverviewItem;
  @Input({ required: true }) subtitleItems: ProjectCaseStudyHeaderItem[] = [];

  titleWords: SplitChar[][] = [];

  ngOnChanges(): void {
    this.titleWords = splitTitle(this.projectTitle);
  }
}

function splitTitle(title: string): SplitChar[][] {
  const clean = (title || '').replace(/\s+/g, ' ').trim();
  const total = clean.replace(/\s/g, '').length;
  let index = 0;

  return clean.split(' ').map(word =>
    Array.from(word).map(char => {
      const distanceFromEdge = Math.min(index, total - 1 - index);
      index++;
      return { char, delay: TITLE_START + distanceFromEdge * CHAR_STAGGER };
    })
  );
}
