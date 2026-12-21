import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../section-header/section-header.component';
import {SECTION} from "../section-header/section-header.config";
import { RouterModule, Router } from '@angular/router';
import { PAGES_CONFIG } from '../../app/app.routes';
import {PAGES} from "../../models/pages";
import { SOCIALS } from "../../models/socials";

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  SECTION = SECTION;

  constructor(private router: Router) {}

  footerContent = {
    name: 'Zhenya Dobrovolska',
    rights: '© All rights reserved'
  }

  socials = SOCIALS;

  pages = PAGES_CONFIG.filter(page => page.route !== '/' + PAGES.HOME && page.route !== '/');

  onContactClick() {
    this.router.navigate([PAGES.CONTACT]);
  }
}
