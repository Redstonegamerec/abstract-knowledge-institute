import { useEffect } from "react";

function upsertMeta(name, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertProperty(property, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(url) {
  if (!url) return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

function upsertJsonLd(id, data) {
  if (!data) return;
  let script = document.querySelector(`script[data-seo-json="${id}"]`);
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-json", id);
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export default function SEO({
  title,
  description,
  keywords = [],
  image = "/images/abstract-knowledge-logo.png",
  type = "website",
  jsonLd,
}) {
  useEffect(() => {
    const url = window.location.href;

    document.title = title;
    upsertMeta("description", description);
    upsertMeta("keywords", keywords.join(", "));
    upsertMeta("robots", "index, follow");
    upsertProperty("og:title", title);
    upsertProperty("og:description", description);
    upsertProperty("og:type", type);
    upsertProperty("og:url", url);
    upsertProperty("og:image", new URL(image, window.location.origin).href);
    upsertProperty("og:site_name", "Abstract Knowledge Institute");
    upsertMeta("twitter:card", "summary_large_image");
    upsertMeta("twitter:title", title);
    upsertMeta("twitter:description", description);
    upsertMeta("twitter:image", new URL(image, window.location.origin).href);
    upsertCanonical(url);
    upsertJsonLd("page-schema", jsonLd);
  }, [title, description, keywords, image, type, jsonLd]);

  return null;
}
