import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "映迹 · 把喜欢的生活留下", description: "生活图文与短内容社区" };
export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="zh-CN"><body>{children}</body></html>; }
