import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactElement } from "react";
import {
  Document,
  Image,
  Page,
  Path,
  StyleSheet,
  Svg,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import { novels, type Chapter, type Plate } from "@/db/schema";
import { SPECIMEN_CHAPTERS, SPECIMEN_META, SPECIMEN_PLATES } from "@/lib/manuscript";
import { BODY, PAGE, paginate } from "@/lib/paginate";
import { categoryOf } from "@/lib/categories";
import { deriveSeries, type Sibling } from "@/lib/series";

type Novel = typeof novels.$inferSelect;
export type Part = "full" | "interior" | "cover";

/* Print safety: the interior is struck black-only with no background fills,
   because a single colour anywhere in a paperback interior bills the whole
   book as a colour interior. Vermilion lives on the cover, where it is free. */
const INK = "#000000";
const SOFT = "#4A4A4A";
const PAPER = "#FFFFFF";
const VERM = "#C4452B";
const CREAM = "#F3EDE3";

const assetCache = new Map<string, string>();
function asset(file: string) {
  const p = path.join(process.cwd(), "public", file);
  if (!assetCache.has(p)) {
    try {
      assetCache.set(p, `data:image/jpeg;base64,${readFileSync(p).toString("base64")}`);
    } catch {
      assetCache.set(p, "");
    }
  }
  return assetCache.get(p) ?? "";
}

function plateSrc(plate?: Plate) {
  if (!plate) return "";
  if (plate.b64) return `data:image/jpeg;base64,${plate.b64}`;
  if (plate.file) return asset(plate.file);
  return "";
}

const s = StyleSheet.create({
  page: { backgroundColor: PAPER, fontFamily: "Times-Roman", color: INK },
  measure: { paddingHorizontal: PAGE.ml, paddingTop: PAGE.mt, paddingBottom: PAGE.mb, flex: 1 },
  body: { fontSize: BODY.size, lineHeight: BODY.leading, textAlign: "justify", marginBottom: 7 },
  folio: { position: "absolute", bottom: 34, left: 0, right: 0, textAlign: "center", fontSize: 9, color: SOFT, fontFamily: "Times-Roman" },
  mono: { fontFamily: "Helvetica", fontSize: 8, letterSpacing: 2.2, color: SOFT },
  centered: { alignItems: "center", justifyContent: "center" },
});

/* ----------------------------- ornaments ----------------------------- */

function Frame() {
  return (
    <Svg width={PAGE.w} height={PAGE.h} style={{ position: "absolute", top: 0, left: 0 }}>
      <Path d={`M26 26 H${PAGE.w - 26} V${PAGE.h - 26} H26 Z`} stroke={INK} strokeWidth={0.9} fill="none" />
      <Path d={`M31 31 H${PAGE.w - 31} V${PAGE.h - 31} H31 Z`} stroke={INK} strokeWidth={0.4} fill="none" />
      {[
        [31, 31, 1, 1],
        [PAGE.w - 31, 31, -1, 1],
        [31, PAGE.h - 31, 1, -1],
        [PAGE.w - 31, PAGE.h - 31, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <Path
          key={i}
          d={
            `M ${x} ${y + 24 * sy} C ${x} ${y + 9 * sy} ${x + 9 * sx} ${y} ${x + 24 * sx} ${y} ` +
            `M ${x + 6 * sx} ${y + 30 * sy} C ${x + 6 * sx} ${y + 14 * sy} ${x + 14 * sx} ${y + 6 * sy} ${x + 30 * sx} ${y + 6 * sy} ` +
            `M ${x + 13 * sx} ${y + 13 * sy} l ${5 * sx} ${5 * sy} l ${-5 * sx} ${5 * sy} l ${-5 * sx} ${-5 * sy} z`
          }
          stroke={INK}
          strokeWidth={0.6}
          fill="none"
        />
      ))}
    </Svg>
  );
}

function Rule({ w = 44, mt = 0, mb = 0 }: { w?: number; mt?: number; mb?: number }) {
  return <View style={{ width: w, height: 1, backgroundColor: INK, marginTop: mt, marginBottom: mb }} />;
}

/* ------------------------------ pieces ------------------------------ */

function CoverPage({ novel, cover }: { novel: Novel; cover: string }) {
  const upper = novel.author.toUpperCase();
  return (
    <Page size={[PAGE.w, PAGE.h]} style={s.page}>
      {cover ? (
        <Image src={cover} style={{ position: "absolute", top: 0, left: 0, width: PAGE.w, height: PAGE.h }} />
      ) : (
        <View style={{ position: "absolute", top: 0, left: 0, width: PAGE.w, height: PAGE.h, backgroundColor: "#141B22" }} />
      )}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: PAGE.w,
          height: 340,
          backgroundColor: "rgba(6,8,10,0.5)",
        }}
      />
      <View style={{ paddingHorizontal: 44, paddingTop: 58 }}>
        <Text style={{ fontFamily: "Helvetica", fontSize: 7.5, letterSpacing: 3, color: "rgba(255,255,255,0.72)", textAlign: "center" }}>
          IMPRINT · A NOVEL A DAY
        </Text>
        <View style={{ alignItems: "center", marginTop: 34 }}>
          <View style={{ width: 46, height: 1.5, backgroundColor: VERM, marginBottom: 22 }} />
        </View>
        <Text
          style={{
            fontFamily: "Times-Bold",
            fontSize: novel.title.length > 26 ? 27 : 33,
            lineHeight: 1.14,
            color: "#FFFFFF",
            textAlign: "center",
          }}
        >
          {novel.title}
        </Text>
        <Text
          style={{
            fontFamily: "Helvetica",
            fontSize: 9,
            letterSpacing: 3.4,
            color: "rgba(255,255,255,0.86)",
            textAlign: "center",
            marginTop: 26,
          }}
        >
          {upper}
        </Text>
      </View>
      <View style={{ position: "absolute", bottom: 0, left: 0, width: PAGE.w, height: 7, backgroundColor: VERM }} />
      <View style={{ position: "absolute", bottom: 30, left: 0, width: PAGE.w, alignItems: "center" }}>
        <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 2.6, color: "rgba(255,255,255,0.66)" }}>
          {novel.genre.toUpperCase()}
        </Text>
      </View>
    </Page>
  );
}

function FrontMatter({ novel, chapters, siblings = [] }: { novel: Novel; chapters: Chapter[]; siblings?: Sibling[] }) {
  const contents = chapters.slice(0, 14);
  const series = deriveSeries(novel, categoryOf(novel.categoryId));
  return (
    <>
      {/* half title */}
      <Page size={[PAGE.w, PAGE.h]} style={s.page}>
        <View style={[s.measure, s.centered]}>
          <Text style={{ fontSize: 17, letterSpacing: 0.6 }}>{novel.title}</Text>
        </View>
      </Page>

      {/* title page — framed */}
      <Page size={[PAGE.w, PAGE.h]} style={s.page}>
        <Frame />
        <View style={[s.measure, s.centered, { paddingHorizontal: 74 }]}>
          <Text style={{ fontFamily: "Helvetica", fontSize: 7.5, letterSpacing: 3, color: SOFT }}>IMPRINT · DAILY NOVEL PRESS</Text>
          <Rule mt={26} mb={34} />
          <Text style={{ fontFamily: "Times-Bold", fontSize: novel.title.length > 26 ? 24 : 28, lineHeight: 1.16, textAlign: "center" }}>
            {novel.title}
          </Text>
          <Text style={{ fontStyle: "italic", fontSize: 12.5, marginTop: 16, color: SOFT }}>{novel.subtitle || "A Novel"}</Text>
          <Rule mt={38} mb={24} w={70} />
          <Text style={{ fontFamily: "Helvetica", fontSize: 10, letterSpacing: 3 }}>{novel.author.toUpperCase()}</Text>
        </View>
        <View style={{ position: "absolute", bottom: 52, left: 0, width: PAGE.w, alignItems: "center" }}>
          <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 2.6, color: SOFT }}>
            {series.name.toUpperCase()} · BOOK {series.book}
          </Text>
          <Rule w={30} mt={10} mb={10} />
          <Text style={{ fontFamily: "Helvetica", fontSize: 6.5, letterSpacing: 2.4, color: SOFT }}>NO. {novel.dayNo}</Text>
        </View>
      </Page>

      {/* copyright */}
      <Page size={[PAGE.w, PAGE.h]} style={s.page}>
        <View style={[s.measure, { paddingTop: PAGE.h - 250 }]}>
          <Text style={{ fontSize: 8.5, lineHeight: 1.7, color: SOFT }}>
            Copyright © {new Date(novel.createdAt).getFullYear()} {novel.author}. All rights reserved.
          </Text>
          <Text style={{ fontSize: 8.5, lineHeight: 1.7, color: SOFT, marginTop: 8 }}>
            This is a work of fiction. Names, characters, places and incidents are either the product of the author’s imagination or are used
            fictitiously, and any resemblance to actual persons, living or dead, events or locales is entirely coincidental.
          </Text>
          <Text style={{ fontSize: 8.5, lineHeight: 1.7, color: SOFT, marginTop: 8 }}>
            First electronic edition · published through Amazon KDP{"\n"}Set in Times New Roman, 11.5/17.25 on 6 × 9 in{"\n"}Interior struck
            black-only · {novel.pages} pages · Day No. {novel.dayNo}
          </Text>
          {siblings.length ? (
            <Text style={{ fontSize: 8.5, lineHeight: 1.7, color: SOFT, marginTop: 12 }}>
              Also by this author:{"\n"}
              {siblings.map((s) => s.title).join(" · ")}
            </Text>
          ) : null}
          <View style={{ marginTop: 18 }}>
            <Rule w={26} />
          </View>
          <Text style={{ fontFamily: "Helvetica", fontSize: 6.5, letterSpacing: 2, color: SOFT, marginTop: 10 }}>
            IMPRINT — THE DAILY NOVEL PRESS
          </Text>
        </View>
      </Page>

      {/* epigraph / premise — framed */}
      <Page size={[PAGE.w, PAGE.h]} style={s.page}>
        <Frame />
        <View style={[s.measure, s.centered, { paddingHorizontal: 78 }]}>
          <Rule w={28} mb={30} />
          <Text style={{ fontStyle: "italic", fontSize: 13, lineHeight: 1.7, textAlign: "center" }}>{novel.logline}</Text>
          <Rule mt={30} w={28} />
        </View>
      </Page>

      {/* contents */}
      <Page size={[PAGE.w, PAGE.h]} style={s.page}>
        <View style={s.measure}>
          <Text style={{ fontFamily: "Helvetica", fontSize: 7.5, letterSpacing: 3, color: SOFT }}>CONTENTS</Text>
          <Rule mt={10} mb={26} w={PAGE.w - PAGE.ml - PAGE.mr} />
          {contents.map((c) => (
            <View key={c.n} style={{ flexDirection: "row", alignItems: "flex-end", marginBottom: 11 }}>
              <Text style={{ fontSize: 9, width: 34, color: SOFT }}>{roman(c.n)}</Text>
              <Text style={{ fontSize: 11.5, flex: 1 }}>{c.title}</Text>
              <View style={{ borderBottomWidth: 0.6, borderBottomStyle: "dotted", borderBottomColor: SOFT, flex: 1, marginHorizontal: 6, height: 7 }} />
              <Text style={{ fontSize: 9.5, color: SOFT }}>{contentsFolio(c.n)}</Text>
            </View>
          ))}
        </View>
      </Page>
    </>
  );
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
const roman = (n: number) => ROMAN[n - 1] ?? String(n);
const contentsFolio = (n: number) => 1 + (n - 1) * 3;

function PlatePage({ slot, caption, src, folio }: { slot: string; caption: string; src: string; folio?: number }) {
  return (
    <Page size={[PAGE.w, PAGE.h]} style={s.page}>
      <Frame />
      <View style={[s.measure, s.centered, { paddingHorizontal: 54, paddingTop: 76 }]}>
        {src ? <Image src={src} style={{ width: 264, height: 396 }} /> : <View style={{ width: 264, height: 396, backgroundColor: "#EDEDED" }} />}
        <View style={{ alignItems: "center", marginTop: 24 }}>
          <Rule w={54} mb={12} />
          <Text style={{ fontStyle: "italic", fontSize: 8.5, color: SOFT, textAlign: "center", lineHeight: 1.5 }}>{caption}</Text>
        </View>
      </View>
      {folio ? <Text style={s.folio}>{folio}</Text> : null}
      <Text style={{ fontFamily: "Helvetica", fontSize: 6.5, letterSpacing: 2.4, color: SOFT, position: "absolute", bottom: 46, left: 0, right: 0, textAlign: "center" }}>
        {slot === "mid" ? "PLATE II" : slot === "outro" ? "PLATE III" : "PLATE I"}
      </Text>
    </Page>
  );
}

function ChapterOpen({ sheet, paras }: { sheet: Extract<import("@/lib/paginate").Sheet, { kind: "open" }>; paras: string[] }) {
  return (
    <Page size={[PAGE.w, PAGE.h]} style={s.page}>
      <View style={s.measure}>
        <View style={{ alignItems: "center", marginTop: 34, marginBottom: 30 }}>
          <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 3.2, color: SOFT }}>CHAPTER</Text>
          <Text style={{ fontFamily: "Times-Bold", fontSize: 26, marginTop: 8 }}>{roman(sheet.n)}</Text>
          <View style={{ width: 40, height: 1, backgroundColor: INK, marginTop: 16, marginBottom: 16 }} />
          <Text style={{ fontFamily: "Times-Bold", fontSize: 14.5, textAlign: "center", letterSpacing: 0.4 }}>{sheet.title}</Text>
        </View>
        {paras.map((p, i) => (
          <Text key={i} style={[s.body, i > 0 ? { textIndent: 13 } : undefined]}>
            {i === 0 ? opening(p) : p}
          </Text>
        ))}
      </View>
      <Text style={s.folio}>{sheet.folio}</Text>
    </Page>
  );
}

function ContPage({ folio, paras }: { folio: number; paras: string[] }) {
  return (
    <Page size={[PAGE.w, PAGE.h]} style={s.page}>
      <View style={s.measure}>
        <View style={{ height: 22 }} />
        {paras.map((p, i) => (
          <Text key={i} style={[s.body, i > 0 ? { textIndent: 13 } : undefined]}>
            {p}
          </Text>
        ))}
      </View>
      <Text style={s.folio}>{folio}</Text>
    </Page>
  );
}

/** First four characters set a touch larger — a proper small opening, no float. */
function opening(p: string) {
  const letters = p.slice(0, 4).toUpperCase();
  return `${letters}${p.slice(4)}`;
}

function Colophon({ novel }: { novel: Novel }) {
  return (
    <Page size={[PAGE.w, PAGE.h]} style={s.page}>
      <Frame />
      <View style={[s.measure, s.centered, { paddingHorizontal: 70 }]}>
        <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 3, color: SOFT }}>COLOPHON</Text>
        <Rule mt={18} mb={26} />
        <Text style={{ fontSize: 9.5, lineHeight: 1.75, textAlign: "center", color: SOFT }}>
          {novel.title} was set on 6 × 9 in stock in Times New Roman at 11.5/17.25, with a 13 pt first-line indent and a justified measure of
          forty-eight characters. The interior is struck black-only with no background fills, as a print interior must be. The border and
          headpiece ornaments were drawn as vector, not photographed.
        </Text>
        <Text style={{ fontSize: 9.5, lineHeight: 1.75, textAlign: "center", color: SOFT, marginTop: 14 }}>
          {novel.words.toLocaleString("en-US")} words in {novel.pages} pages. Set and proofed by IMPRINT across seven phases —
          {novel.provider === "ledger" ? " archival" : ` ${novel.provider}`}.
        </Text>
        <Rule mt={30} mb={14} w={28} />
        <Text style={{ fontFamily: "Times-Italic", fontSize: 10, textAlign: "center" }}>Day No. {novel.dayNo}</Text>
      </View>
    </Page>
  );
}

function SheetPage({ novel }: { novel: Novel }) {
  const meta = novel.meta ?? SPECIMEN_META;
  const rows: [string, string][] = [
    ["TITLE", novel.title],
    ["SUBTITLE", novel.subtitle],
    ["AUTHOR", novel.author],
    ["GENRE", novel.genre],
    ["PRICE", meta.price],
    ["WORDS", novel.words.toLocaleString("en-US")],
    ["PAGES", String(novel.pages)],
    ["IMPRINT", `No. ${novel.dayNo}`],
    ["ENGINE", novel.provider],
  ];
  return (
    <Page size={[PAGE.w, PAGE.h]} style={s.page}>
      <View style={[s.measure, { paddingTop: 58 }]}>
        <Text style={{ fontFamily: "Helvetica", fontSize: 7.5, letterSpacing: 3, color: INK }}>KDP IMPRINT SHEET</Text>
        <Text style={{ fontFamily: "Helvetica", fontSize: 6.5, letterSpacing: 1.6, color: VERM, marginTop: 6 }}>
          PROOF COPY — NOT PART OF THE UPLOAD FILE
        </Text>
        <Rule mt={10} mb={20} w={PAGE.w - PAGE.ml - PAGE.mr} />
        {rows.map(([k, v]) => (
          <View key={k} style={{ flexDirection: "row", marginBottom: 7 }}>
            <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 1.4, color: SOFT, width: 74 }}>{k}</Text>
            <Text style={{ fontSize: 10, flex: 1 }}>{v}</Text>
          </View>
        ))}
        <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 1.4, color: SOFT, marginTop: 14 }}>7 KEYWORDS</Text>
        <Rule mt={4} mb={8} w={PAGE.w - PAGE.ml - PAGE.mr} />
        {meta.keywords.map((k, i) => (
          <Text key={i} style={{ fontSize: 9.5, marginBottom: 4 }}>
            {String(i + 1).padStart(2, "0")} · {k}
          </Text>
        ))}
        <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 1.4, color: SOFT, marginTop: 14 }}>3 CATEGORIES</Text>
        <Rule mt={4} mb={8} w={PAGE.w - PAGE.ml - PAGE.mr} />
        {meta.categories.map((c, i) => (
          <Text key={i} style={{ fontSize: 9.5, marginBottom: 4 }}>
            {c}
          </Text>
        ))}
        <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 1.4, color: SOFT, marginTop: 16 }}>DESCRIPTION</Text>
        <Rule mt={4} mb={8} w={PAGE.w - PAGE.ml - PAGE.mr} />
        <Text style={{ fontSize: 8.8, lineHeight: 1.6, color: SOFT }}>{meta.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()}</Text>
      </View>
    </Page>
  );
}

/* ----------------------------- document ----------------------------- */

export function ProofDoc({ novel, part, siblings = [] }: { novel: Novel; part: Part; siblings?: Sibling[] }) {
  const chapters: Chapter[] = novel.chapters?.length ? novel.chapters : SPECIMEN_CHAPTERS;
  const plates: Plate[] = novel.plates?.length ? novel.plates : [...SPECIMEN_PLATES];
  const cover = plateSrc(plates.find((p) => p.slot === "cover")) || asset("images/cover.jpg");
  const front = plates.find((p) => p.slot === "frontispiece") ?? SPECIMEN_PLATES[0];
  const mid = plates.find((p) => p.slot === "mid") ?? SPECIMEN_PLATES[1];
  const outro = plates.find((p) => p.slot === "outro") ?? SPECIMEN_PLATES[2];
  const { sheets } = paginate(chapters);
  const meta = novel.meta ?? SPECIMEN_META;

  return (
    <Document
      title={novel.title}
      author={novel.author}
      subject={novel.subtitle || "A Novel"}
      keywords={meta.keywords.join(", ")}
      producer="IMPRINT — the daily novel press"
      creator="IMPRINT"
      language={novel.genre}
    >
      {part === "cover" ? (
        <CoverPage novel={novel} cover={cover} />
      ) : (
        <>
          <FrontMatter novel={novel} chapters={chapters} siblings={siblings} />
          <PlatePage slot="frontispiece" caption={front.caption} src={plateSrc(front)} />
          {sheets.map((sheet, i) =>
            sheet.kind === "open" ? (
              <ChapterOpen key={`o${i}`} sheet={sheet} paras={sheet.paras} />
            ) : sheet.kind === "cont" ? (
              <ContPage key={`c${i}`} folio={sheet.folio} paras={sheet.paras} />
            ) : (
              <PlatePage
                key={`p${i}`}
                slot={sheet.slot}
                caption={sheet.slot === "mid" ? mid.caption : outro.caption}
                src={plateSrc(sheet.slot === "mid" ? mid : outro)}
                folio={sheet.folio}
              />
            ),
          )}
          <Colophon novel={novel} />
          {part === "full" ? <SheetPage novel={novel} /> : null}
        </>
      )}
    </Document>
  );
}

export async function renderProof(novel: Novel, part: Part, siblings: Sibling[] = []): Promise<Buffer> {
  const el = <ProofDoc novel={novel} part={part} siblings={siblings} />;
  return renderToBuffer(el as never) as Promise<Buffer>;
}

/* ─────────── paperback cover wrap: back + spine + front ───────────
   KDP: width = 2 × (trim + 0.125in bleed) + spine, height = trim + 2 × bleed.
   Spine = 0.002252 in per page on white stock. Spine type needs 79+ pages. */
export const wrapSize = (pages: number) => {
  const spine = Math.max(6, Math.round((Math.max(24, pages) * 0.002252 * 72) * 10) / 10);
  return { width: 882 + spine, height: 666, spine };
};

export function CoverWrapDoc({ novel }: { novel: Novel }) {
  const { width, height, spine } = wrapSize(novel.pages);
  const plates = novel.plates?.length ? novel.plates : [...SPECIMEN_PLATES];
  const cover = plateSrc(plates.find((p) => p.slot === "cover")) || asset("images/cover.jpg");
  const series = deriveSeries(novel, categoryOf(novel.categoryId));
  const blurb = (novel.meta?.description ?? novel.logline).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const showSpineType = novel.pages >= 79;

  return (
    <Document title={`${novel.title} — full cover`} author={novel.author} producer="IMPRINT">
      <Page size={[width, height]} style={{ backgroundColor: "#12110F", flexDirection: "row", fontFamily: "Times-Roman", color: "#F3EDE3" }}>
        {/* back */}
        <View style={{ width: 441, height, paddingHorizontal: 44, paddingTop: 54, paddingBottom: 40, backgroundColor: "#151311" }}>
          <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 3, color: "#C4452B" }}>{series.name.toUpperCase()} · BOOK {series.book}</Text>
          <View style={{ width: 40, height: 1, backgroundColor: "#F3EDE3", marginTop: 14, marginBottom: 18, opacity: 0.6 }} />
          <Text style={{ fontSize: 9.5, lineHeight: 1.6, color: "#E9E1D4" }}>{blurb.slice(0, 620)}</Text>
          <View style={{ flex: 1 }} />
          <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" }}>
            <View style={{ width: 190 }}>
              <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 2.4, color: "#F3EDE3" }}>IMPRINT — THE DAILY NOVEL PRESS</Text>
              <Text style={{ fontFamily: "Helvetica", fontSize: 7, letterSpacing: 2, color: "#A79B88", marginTop: 6 }}>
                {novel.meta?.price ?? "$4.99"} · KINDLE + PAPERBACK
              </Text>
            </View>
            <View style={{ width: 84, height: 52, backgroundColor: "#FFFFFF", justifyContent: "center", alignItems: "center", padding: 4 }}>
              <Text style={{ fontFamily: "Helvetica", fontSize: 5.5, color: "#12110F", textAlign: "center" }}>ISBN ASSIGNED {"\n"}ON PUBLICATION</Text>
            </View>
          </View>
        </View>

        {/* spine */}
        <View style={{ width: spine, height, backgroundColor: "#0E0D0C", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          {showSpineType ? (
            <Svg width={spine} height={height} style={{ position: "absolute", top: 0, left: 0 }}>
              <Text
                transform={`rotate(90 ${spine / 2} ${height / 2})`}
                x={spine / 2 - 64}
                y={height / 2}
                textAnchor="middle"
                fill="#A79B88"
                style={{ fontSize: 7.5, letterSpacing: 2 }}
              >
                {novel.author.toUpperCase()}
              </Text>
              <Text
                transform={`rotate(90 ${spine / 2} ${height / 2})`}
                x={spine / 2 + 44}
                y={height / 2}
                textAnchor="middle"
                fill="#F3EDE3"
                style={{ fontSize: 9.5 }}
              >
                {novel.title}
              </Text>
            </Svg>
          ) : (
            <View style={{ width: Math.max(6, spine * 0.55), height: 6, backgroundColor: "#C4452B" }} />
          )}
        </View>

        {/* front */}
        <View style={{ width: 441, height, overflow: "hidden" }}>
          {cover ? (
            <Image src={cover} style={{ position: "absolute", top: 0, left: 0, width: 441, height }} />
          ) : (
            <View style={{ position: "absolute", top: 0, left: 0, width: 441, height, backgroundColor: "#141B22" }} />
          )}
          <View style={{ position: "absolute", top: 0, left: 0, width: 441, height: 330, backgroundColor: "rgba(6,8,10,0.5)" }} />
          <View style={{ position: "absolute", left: 44, right: 44, top: 62 }}>
            <Text style={{ fontFamily: "Helvetica", fontSize: 7.5, letterSpacing: 3, color: "rgba(255,255,255,0.75)", textAlign: "center" }}>
              {series.name.toUpperCase()} · BOOK {series.book}
            </Text>
            <View style={{ alignItems: "center", marginTop: 20 }}>
              <View style={{ width: 44, height: 1.5, backgroundColor: "#C4452B" }} />
            </View>
            <Text style={{ fontFamily: "Times-Bold", fontSize: novel.title.length > 26 ? 25 : 30, lineHeight: 1.14, color: "#FFFFFF", textAlign: "center", marginTop: 20 }}>
              {novel.title}
            </Text>
            <Text style={{ fontFamily: "Helvetica", fontSize: 9, letterSpacing: 3.2, color: "rgba(255,255,255,0.88)", textAlign: "center", marginTop: 22 }}>
              {novel.author.toUpperCase()}
            </Text>
          </View>
          <View style={{ position: "absolute", bottom: 0, left: 0, width: 441, height: 7, backgroundColor: "#C4452B" }} />
        </View>
      </Page>
    </Document>
  );
}

export async function renderWrap(novel: Novel): Promise<Buffer> {
  return renderToBuffer(<CoverWrapDoc novel={novel} /> as never) as Promise<Buffer>;
}

export function sheetText(novel: Novel) {
  const meta = novel.meta ?? SPECIMEN_META;
  return [
    `KDP IMPRINT SHEET — NO. ${novel.dayNo}`,
    `Prepared by IMPRINT, the daily novel press`,
    ``,
    `TITLE         ${novel.title}`,
    `SUBTITLE      ${novel.subtitle}`,
    `AUTHOR        ${novel.author}`,
    `GENRE         ${novel.genre}`,
    `PRICE         ${meta.price}`,
    `WORDS         ${novel.words}`,
    `PAGES         ${novel.pages}`,
    `ENGINE        ${novel.provider}`,
    ``,
    `7 KEYWORDS`,
    ...meta.keywords.map((k, i) => `  ${i + 1}. ${k}`),
    ``,
    `3 CATEGORIES`,
    ...meta.categories.map((c, i) => `  ${i + 1}. ${c}`),
    ``,
    `DESCRIPTION (HTML)`,
    meta.description,
    ``,
    `UPLOAD ROUTE`,
    `  eBook (Kindle) .... EPUB or DOCK — KDP does not accept PDF for eBooks`,
    `  Paperback ......... interior.pdf (6 x 9in, black-only) + cover.pdf`,
    `  Note .............. Amazon publishes no public KDP API; this sheet is`,
    `                      the hand-off package for the KDP console.`,
  ].join("\n");
}
