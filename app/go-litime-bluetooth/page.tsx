import VanityPage from "@/components/go-vanity/vanity";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const repoName = "go-litime-bluetooth";

  return {
    title: `${repoName} - AlpineWorks`,
    other: {
      "go-import": `alpineworks.io/${repoName} git https://github.com/alpineworks/${repoName}`,
      "go-source": `alpineworks.io/${repoName} https://github.com/alpineworks/${repoName} https://github.com/alpineworks/${repoName}/tree/main{/dir} https://github.com/alpineworks/${repoName}/blob/main{/dir}/{file}#L{line}`,
    },
  };
}

export default function GoLiTimeBluetooth() {
  return (
    <>
      <VanityPage repoName="go-litime-bluetooth" />
    </>
  );
}
