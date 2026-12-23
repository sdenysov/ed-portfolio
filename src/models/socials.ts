export interface SocialLink {
  name: string;
  icon: string;
  heroIcon?: string;
  link: string;
}

export const SOCIALS: SocialLink[] = [
  {
    name: 'LinkedIn',
    icon: 'images/footer/linkedin.svg',
    heroIcon: 'images/overview/linkedin.svg',
    link: 'https://www.linkedin.com/in/yevheniia-dobrovolska-02b6a91b0/'
  },
  {
    name: 'Behance',
    icon: 'images/footer/behance.svg',
    heroIcon: 'images/overview/behance.svg',
    link: 'https://www.behance.net/ydobrovolska'
  },
  {
    name: 'Dribbble',
    icon: 'images/footer/dribbble.svg',
    heroIcon: 'images/overview/dribbble.svg',
    link: 'https://dribbble.com/ZhenyaD'
  }
];
