import dynamic from "next/dynamic";
import Head from "next/head";

const CustomCursor = dynamic(
  () => import("@/components/CustomCursor"),
  { ssr: false }
);
const Hero = dynamic(() => import("@/sections/Hero"), { ssr: false });
const Catalog = dynamic(() => import("@/sections/Catalog"), { ssr: false });
const Story = dynamic(() => import("@/sections/Story"), { ssr: false });
const Footer = dynamic(() => import("@/sections/Footer"), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>Patek Philippe — Since 1839</title>
        <meta
          name="description"
          content="Five timepieces. One Maison. Family-owned since 1839. The definitive luxury watch collection."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <CustomCursor />
      <main style={{ background: "#050509", cursor: "none" }}>
        <Hero />
        <Catalog />
        <Story />
        <Footer />
      </main>
    </>
  );
}
