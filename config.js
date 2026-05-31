// Where the frontend finds the API. This is the one file to template per env.
//
//   Local dev  -> point straight at the backend (different port/origin):
//                 the backend has CORS enabled, so this works.
//   Production -> set "" so requests are same-origin ("/api") and nginx
//                 proxies /api to the backend. Your Ansible role overwrites
//                 this file (e.g. from a Jinja template) with the right value.
window.API_BASE = "http://localhost:8000";
