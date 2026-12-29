/**
 * Every screenshot, in gallery order.
 * File: assets/images/<group>/<id>.webp    Text: shot.<group>.<id>
 * Each one also has assets/images/<group>/small/<id>.webp, which is `smallWidth` wide.
 */
export const SCREENSHOTS = {
  site: {
    width: 1600,
    height: 640,
    smallWidth: 800,
    ids: [
      'home', 'intro', 'about', 'skills', 'education', 'certificates',
      'services', 'blog', 'article', 'faq', 'contact', 'footer',
    ],
  },
  dashboard: {
    width: 1600,
    height: 640,
    smallWidth: 800,
    ids: [
      'welcome', 'statistics', 'charts', 'activity', 'products', 'product-editor',
      'blogs', 'blog-editor', 'experience', 'certificates', 'profile', 'sign-out',
    ],
  },
};
