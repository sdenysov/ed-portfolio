import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SOCIALS } from '../../models/socials';

interface SplitChar {
  char: string;
  delay: number; // seconds
}

/** A block of text split into lines → words → characters, for the per-letter intro animation. */
type SplitLines = SplitChar[][][];

// Intro timeline (seconds), modelled on the reference hero:
// photo scales in → about slides in from the left → details from the right → titles reveal letter by letter.
const TITLE_START = 1;
const CHAR_STAGGER = 0.02;

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OverviewComponent {
  greeting = 'Hi there, I’m';
  name = 'Zhenya Dobrovolska';
  role = 'Product Designer';
  location = 'Based in Calgary, CA';

  titleLines = splitText([this.greeting, this.name]);
  roleLines = splitText([this.role, this.location]);

  aboutParagraphs = [
    'I design intuitive interfaces, complex workflows and scalable design systems for web and mobile.',
    '5+ years of experience across Europe and Canada, from healthcare to travel tech'
  ];

  profileImageUrl = 'images/profile/profile.png';

  specialities = [
    { title: 'Product & UI/UX design', icon: 'images/expertise/product.png' },
    { title: 'Design systems', icon: 'images/expertise/design.png' },
    { title: 'UX research', icon: 'images/expertise/research.svg' }
  ];

  socials = SOCIALS;
}

/**
 * Splits lines into words and characters. Each character gets a delay that grows
 * with its distance from the nearest edge of the whole block, so the letters
 * reveal from both ends towards the middle.
 */
function splitText(lines: string[]): SplitLines {
  const total = lines.reduce((sum, line) => sum + line.replace(/\s/g, '').length, 0);
  let index = 0;

  return lines.map(line =>
    line.split(' ').map(word =>
      Array.from(word).map(char => {
        const distanceFromEdge = Math.min(index, total - 1 - index);
        index++;
        return { char, delay: TITLE_START + distanceFromEdge * CHAR_STAGGER };
      })
    )
  );
}
