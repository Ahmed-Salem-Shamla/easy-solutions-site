/** The five steps of one post. Text: route.<id>.title and route.<id>.text */
export const PUBLISH_STEPS = ['write', 'save', 'live', 'track', 'update'];

export const FIRST_STEP = 1;

/** The steps during which each device is in focus. */
export const DEVICE_STEPS = {
  dashboard: [1, 4, 5],
  api: [2],
  site: [3],
};

/** What each browser window shows during each step. */
export const DASHBOARD_SCREENS = [
  { screenshot: 'blog-editor', steps: [1, 2, 3] },
  { screenshot: 'statistics', steps: [4] },
  { screenshot: 'experience', steps: [5] },
];

export const SITE_SCREENS = [
  { screenshot: 'blog', steps: [1, 2] },
  { screenshot: 'article', steps: [3, 4] },
  { screenshot: 'education', steps: [5] },
];
