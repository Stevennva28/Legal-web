import { CategoryInfo } from './types';

export const SITE_NAME = 'LegalHub';
export const SITE_TAGLINE = 'Chia sẻ hành trình luật sư';
export const SITE_DESCRIPTION = 'Blog chia sẻ kiến thức, kinh nghiệm và góc nhìn về nghề luật dành cho sinh viên luật và luật sư trẻ Việt Nam';

export const CATEGORIES: CategoryInfo[] = [
  {
    value: 'career',
    label: 'Nghề nghiệp luật sư',
    description: 'Hướng dẫn và lời khuyên về sự nghiệp luật sư',
  },
  {
    value: 'skills',
    label: 'Kỹ năng',
    description: 'Kỹ năng cần thiết cho luật sư',
  },
  {
    value: 'education',
    label: 'Học luật',
    description: 'Kiến thức và phương pháp học luật hiệu quả',
  },
  {
    value: 'experience',
    label: 'Kinh nghiệm thực tiễn',
    description: 'Chia sẻ từ thực tế công việc',
  },
  {
    value: 'insights',
    label: 'Góc nhìn & phân tích',
    description: 'Phân tích và góc nhìn về ngành luật',
  },
];

export const POSTS_PER_PAGE = 12;

export const MONTHS_VI = [
  'Tháng 1',
  'Tháng 2',
  'Tháng 3',
  'Tháng 4',
  'Tháng 5',
  'Tháng 6',
  'Tháng 7',
  'Tháng 8',
  'Tháng 9',
  'Tháng 10',
  'Tháng 11',
  'Tháng 12',
];

export const SOCIAL_SHARE_PLATFORMS = [
  {
    name: 'Facebook',
    icon: 'facebook',
    url: (url: string, title: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    name: 'Twitter',
    icon: 'twitter',
    url: (url: string, title: string) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    url: (url: string, title: string) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
];
