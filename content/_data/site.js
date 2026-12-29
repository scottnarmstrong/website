export default {
  title: "Scott Armstrong",
  tagline: "CNRS - Sorbonne Université",
  url: "https://www.scottnarmstrong.com",
  email: "scottnarmstrong@gmail.com",
  analytics: "G-CP9BYS9YK9",
  preview: process.env.SITE_PREVIEW === "1",
  year: new Date().getFullYear(),
  nav: [
    ["Home", "/"],
    ["Contact", "/contact/"],
    ["CV", "/cv/"],
    ["Papers", "/publications/"],
    ["Blog", "/blog/"],
    ["Lean", "/lean-repositories/"],
  ],
};
