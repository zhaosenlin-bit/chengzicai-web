function rewritePath(pathname) {
  if (pathname === "/") {
    return "/index.html";
  }

  if (!pathname.includes(".", pathname.lastIndexOf("/"))) {
    return `${pathname}.html`;
  }

  return pathname;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    url.pathname = rewritePath(url.pathname);

    const response = await env.ASSETS.fetch(new Request(url.toString(), request));
    if (response.status !== 404) {
      return response;
    }

    if (url.pathname.endsWith(".html")) {
      const fallbackUrl = new URL(request.url);
      fallbackUrl.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(fallbackUrl.toString(), request));
    }

    return response;
  }
};
