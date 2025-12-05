export enum PageRoute {
  HOME = 'home',
  ABOUT = 'about',
  CONTACT = 'contact'
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: string;
}

export interface CompanyDetail {
  label: string;
  value: string;
}