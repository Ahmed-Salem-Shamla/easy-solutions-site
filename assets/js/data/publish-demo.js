/** The four steps of one post. Text: route.<id>.title and route.<id>.text */
export const PUBLISH_STEPS = ['write', 'live', 'track', 'update'];

export const FIRST_STEP = 1;

/** The steps during which each device is in focus. */
export const DEVICE_STEPS = {
  dashboard: [1, 3, 4],
  site: [2],
};

/** What each browser window shows during each step. */
export const DASHBOARD_SCREENS = [
  { screenshot: 'blog-editor', steps: [1, 2] },
  { screenshot: 'statistics', steps: [3] },
  { screenshot: 'experience', steps: [4] },
];

export const SITE_SCREENS = [
  { screenshot: 'blog', steps: [1] },
  { screenshot: 'article', steps: [2, 3] },
  { screenshot: 'education', steps: [4] },
];
