export type ImageCategory =
  | "course"
  | "batch"
  | "profile"
  | "banner"
  | "blog"
  | "testSeries";

export const IMAGE_CONFIG:any = {
  course: {
    maxSize: 5 * 1024 * 1024,
    folder: "courses",
  },
  batch: {
    maxSize: 5 * 1024 * 1024,
    folder: "batches",
  },
  profile: {
    maxSize: 2 * 1024 * 1024,
    folder: "profiles",
  },
  banner: {
    maxSize: 3 * 1024 * 1024,
    folder: "banners",
  },
  testSeries:{
    maxSize: 3 * 1024 * 1024,
    folder: "testSeries",
  }
};
