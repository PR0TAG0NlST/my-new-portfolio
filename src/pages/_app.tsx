import type { AppProps } from "next/app";
import Head from "next/head";
import "@/styles/globals.css";
import { InteractiveBackground } from "@/components/InteractiveBackground";
import { CursorFollower } from "@/components/CursorFollower";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <CursorFollower />
      <InteractiveBackground />
      <div className="relative z-10">
        <Component {...pageProps} />
      </div>
    </>
  );
}
