import { readFileSync } from "node:fs";
import path from "node:path";
import { zipSync } from "fflate";
import type { novels } from "@/db/schema";
import { categoryOf } from "@/lib/categories";
import { SPECIMEN_CHAPTERS, SPECIMEN_META } from "@/lib/manuscript";
import { deriveSeries } from "@/lib/series";

type Novel = typeof novels.$inferSelect;

/**
 * A real, valid EPUB 3 — which is what KDP's *Kindle eBook* slot actually
 * wants (the PDF this app sets is the paperback interior). mimetype is
 * written first and stored uncompressed, exactly as the spec requires.
 */

const enc = new TextEncoder();
const esc = (s: string) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/** KDP's blurb HTML is permissive XHTML-ish; make it strictly well-formed. */
function sanitizeHtml(html: string) {
  return (html || "")
    .replace(/<(?!\/?(p|b|i|em|strong|br|ul|ol|li|h3|blockquote)\b)[^>]*>/gi, "")
    .replace(/<(br|hr)\s*\/?>/gi, "<$1/>")
    .replace(/<(p|b|i|em|strong|ul|ol|li|h3|blockquote)>/gi, "<$1>")
    .replace(/<\/(p|b|i|em|strong|ul|ol|li|h3|blockquote)>/gi, "</$1>")
    .replace(/\s+/g, " ");
}

function xhtml(title: string, body: string, css = "body{font-family:serif;line-height:1.6;margin:0 1.2em}") {
  return `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
<head>
<meta charset="utf-8"/>
<title>${esc(title)}</title>
<link rel="stylesheet" type="text/css" href="style.css"/>
<style>${css}</style>
</head>
<body>
${body}
</body>
</html>
`;
}

function imageBytes(novel: Novel): Uint8Array | null {
  const cover = novel.plates?.find((p) => p.slot === "cover");
  try {
    if (cover?.b64) return new Uint8Array(Buffer.from(cover.b64, "base64"));
    const file = path.join(process.cwd(), "public", cover?.file ?? "images/cover.jpg");
    return new Uint8Array(readFileSync(file));
  } catch {
    return null;
  }
}

export function buildEpub(novel: Novel, siblings: { title: string; author: string }[] = []): Uint8Array {
  const cat = categoryOf(novel.categoryId);
  const chapters = novel.chapters?.length ? novel.chapters : SPECIMEN_CHAPTERS;
  const meta = novel.meta ?? SPECIMEN_META;
  const series = deriveSeries(novel, cat);
  const modified = new Date().toISOString().replace(/\.\d+Z$/, "Z");
  const hasAlsoBy = siblings.length > 0;
  const bookId = `urn:uuid:${novel.id.replace(/[^0-9a-f-]/gi, "") || "imprint-book"}`;

  const files: Parameters<typeof zipSync>[0] = {};
  // spec rule: first entry, stored uncompressed
  files["mimetype"] = [enc.encode("application/epub+zip"), { level: 0 }];
  files["META-INF/container.xml"] = enc.encode(
    `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`,
  );
  files["OEBPS/style.css"] = enc.encode(
    `body{font-family:Georgia,"Times New Roman",serif;line-height:1.6;margin:0.6em 1.1em;color:#111}
h1{font-size:1.5em;line-height:1.2;margin:0 0 .4em}
h2{font-size:1.15em;margin:1.6em 0 .5em;text-align:center}
p{margin:0 0 .9em;text-indent:1.2em}
p.first{text-indent:0}
.lead{text-align:center;font-variant:small-caps;letter-spacing:.16em;font-size:.78em;color:#555;margin-bottom:1.4em}
.mast{letter-spacing:.28em;font-size:.7em;text-transform:uppercase;color:#666;text-align:center}
.centre{text-align:center;text-indent:0}
`,
  );

  /* ── title page ── */
  files["OEBPS/titlepage.xhtml"] = enc.encode(
    xhtml(
      novel.title,
      `<p class="mast">${esc(cat.name)}</p>
<h1 class="centre">${esc(novel.title)}</h1>
<p class="centre"><em>${esc(novel.subtitle || "A Novel")}</em></p>
<p class="centre">${esc(novel.author)}</p>
<p class="centre" style="font-size:.8em;letter-spacing:.14em;margin-top:2em">${esc(series.name)} · BOOK ${series.book}</p>
<p class="centre" style="font-size:.75em;color:#666">Imprint — the daily novel press</p>`,
    ),
  );

  /* ── description ── */
  files["OEBPS/description.xhtml"] = enc.encode(
    xhtml(
      `${novel.title} — description`,
      `<p class="mast">${esc(novel.title)}</p>${sanitizeHtml(meta.description)}
<p class="centre" style="font-size:.8em;color:#666">${esc(cat.name)} · ${esc(meta.price)} · ${novel.words.toLocaleString("en-US")} words</p>`,
    ),
  );

  /* ── chapters ── */
  const chapterFiles: { id: string; href: string; title: string; file: string }[] = [];
  chapters.forEach((c, i) => {
    const id = `ch${i + 1}`;
    const href = `${id}.xhtml`;
    const body = `<h2>${esc(c.title)}</h2>
${c.paragraphs.map((p, j) => `<p class="${j === 0 ? "first" : ""}">${esc(p)}</p>`).join("\n")}`;
    files[`OEBPS/${href}`] = enc.encode(xhtml(`${novel.title} — ${c.title}`, body));
    chapterFiles.push({ id, href, title: c.title, file: href });
  });

  /* ── cover image ── */
  const img = imageBytes(novel);
  const manifestImages: string[] = [];
  if (img) {
    files["OEBPS/cover.jpg"] = img;
    manifestImages.push('<item id="cover-image" href="cover.jpg" media-type="image/jpeg" properties="cover-image"/>');
  }

  /* ── nav (EPUB3) + NCX (KDP legacy) ── */
  files["OEBPS/nav.xhtml"] = enc.encode(
    `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en" xml:lang="en">
<head><meta charset="utf-8"/><title>Contents</title></head>
<body>
<nav epub:type="toc" id="toc"><h1>Contents</h1><ol>
<li><a href="titlepage.xhtml">Title page</a></li>
${chapterFiles.map((c) => `<li><a href="${c.href}">${esc(c.title)}</a></li>`).join("\n")}
</ol></nav>
</body></html>`,
  );

  const navPoints = chapterFiles
    .map(
      (c, i) =>
        `<navPoint id="navPoint-${i + 1}" playOrder="${i + 1}"><navLabel><text>${esc(c.title)}</text></navLabel><content src="${c.href}"/></navPoint>`,
    )
    .join("\n");
  files["OEBPS/toc.ncx"] = enc.encode(
    `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
<head><meta name="dtb:uid" content="${esc(bookId)}"/><meta name="dtb:depth" content="1"/></head>
<docTitle><text>${esc(novel.title)}</text></docTitle>
<navMap>${navPoints}</navMap>
</ncx>`,
  );

  /* ── package ── */
  files["OEBPS/content.opf"] = enc.encode(
    `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="en">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="bookid">${esc(bookId)}</dc:identifier>
<dc:title>${esc(novel.title)}</dc:title>
<dc:creator>${esc(novel.author)}</dc:creator>
<dc:language>en</dc:language>
<dc:publisher>Imprint — the daily novel press</dc:publisher>
<dc:description>${esc(meta.description.replace(/<[^>]+>/g, " "))}</dc:description>
<dc:subject>${esc(cat.name)}</dc:subject>
${meta.keywords.map((k) => `<dc:subject>${esc(k)}</dc:subject>`).join("\n")}
<meta property="dcterms:modified">${modified}</meta>
<meta name="cover" content="cover-image"/>
</metadata>
<manifest>
<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
<item id="css" href="style.css" media-type="text/css"/>
<item id="title" href="titlepage.xhtml" media-type="application/xhtml+xml"/>
<item id="desc" href="description.xhtml" media-type="application/xhtml+xml"/>
${hasAlsoBy ? '<item id="alsoby" href="alsoby.xhtml" media-type="application/xhtml+xml"/>' : ""}
${manifestImages.join("\n")}
${chapterFiles.map((c) => `<item id="${c.id}" href="${c.file}" media-type="application/xhtml+xml"/>`).join("\n")}
</manifest>
<spine toc="ncx">
<itemref idref="title"/>
<itemref idref="desc"/>
${chapterFiles.map((c) => `<itemref idref="${c.id}"/>`).join("\n")}
${hasAlsoBy ? '<itemref idref="alsoby"/>' : ""}
</spine>
</package>`,
  );

  if (hasAlsoBy) {
    files["OEBPS/alsoby.xhtml"] = enc.encode(
      xhtml(
        `Also by ${novel.author}`,
        `<h2 class="centre">Also by ${esc(novel.author)}</h2>
${siblings.map((s) => `<p class="centre">${esc(s.title)}<br/><span style="font-size:.85em;color:#555">${esc(s.author)}</span></p>`).join("\n")}`,
      ),
    );
  }

  return zipSync(files, { level: 6 });
}

export function epubMeta(novel: Novel) {
  const cat = categoryOf(novel.categoryId);
  const series = deriveSeries(novel, cat);
  return { series, shelf: cat.name };
}
