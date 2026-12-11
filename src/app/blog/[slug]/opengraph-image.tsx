import { ImageResponse } from "next/og";
import { getPost } from "@/lib/data";

// Link preview for each blog post: the post title in this site's style.
export const alt = "A post by Prabhat Namdharani";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug).catch(() => null);
  const title = post?.title ?? "Notes from Prabhat";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0c0a14", color: "#f6f3ff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26 }}>
          <div style={{ width: 52, height: 52, borderRadius: 26, background: "#ff7a45", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 700 }}>P</div>
          <span style={{ opacity: 0.7 }}>From code to customers · Notes</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 60 : 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, opacity: 0.7 }}>
          <span>Prabhat Namdharani</span>
          <span style={{ color: "#ff7a45", opacity: 1 }}>Read the post →</span>
        </div>
      </div>
    ),
    size,
  );
}
