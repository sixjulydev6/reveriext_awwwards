/** Webflow page ids and interaction bundles, keyed by page. */
const shared = [
  "/js/jquery-3.5.1.min.dc5e7f18c8.js",
  "/js/webflow.schunk.95e63651d8cb44ca.js",
  "/js/webflow.schunk.0334b9ecaca6e862.js",
];

export const pages = {
  home: { webflowPageId: "69c509328911debe632ef310", scripts: [...shared, "/js/webflow.3d809ad6.e367ee24a7a1ec1d.js"] },
  "about-us": {
    webflowPageId: "69c5109f8fc0392650371c3c",
    scripts: [...shared, "/js/webflow.schunk.a50404fa231bbdb3.js", "/js/webflow.621ed23d.4d9a76519ce86869.js"],
  },
  restratergy: {
    webflowPageId: "69c5115ff2e1f96dbc1fa33c",
    scripts: [
      ...shared,
      "/js/webflow.schunk.a50404fa231bbdb3.js",
      "/js/webflow.schunk.bad753b47b970d67.js",
      "/js/webflow.e9c41872.7e99685a28b6fbc0.js",
    ],
  },
  relabs: {
    webflowPageId: "69c511af1080cdafd6c44283",
    scripts: [
      ...shared,
      "/js/webflow.schunk.a50404fa231bbdb3.js",
      "/js/webflow.schunk.bad753b47b970d67.js",
      "/js/webflow.e9c41872.7e99685a28b6fbc0.js",
    ],
  },
  reacademy: {
    webflowPageId: "69c512681ca8c007ce225f31",
    scripts: [
      ...shared,
      "/js/webflow.schunk.a50404fa231bbdb3.js",
      "/js/webflow.schunk.bad753b47b970d67.js",
      "/js/webflow.e9c41872.7e99685a28b6fbc0.js",
    ],
  },
  "coming-soon": {
    webflowPageId: "69c50fe9cf874420dd982749",
    scripts: [...shared, "/js/webflow.schunk.a50404fa231bbdb3.js", "/js/webflow.621ed23d.4d9a76519ce86869.js"],
  },
  contact: {
    webflowPageId: "69c5106bd638dbadcb36dcec",
    scripts: [...shared, "/js/webflow.schunk.a50404fa231bbdb3.js", "/js/webflow.621ed23d.4d9a76519ce86869.js"],
  },
  terms: {
    webflowPageId: "69c51320b99defb29fb2e8df",
    scripts: [...shared, "/js/webflow.schunk.a50404fa231bbdb3.js", "/js/webflow.621ed23d.4d9a76519ce86869.js"],
  },
  privacy: {
    webflowPageId: "69c51320b99defb29fb2e8df",
    scripts: [...shared, "/js/webflow.schunk.a50404fa231bbdb3.js", "/js/webflow.621ed23d.4d9a76519ce86869.js"],
  },
};

export type PageKey = keyof typeof pages;
