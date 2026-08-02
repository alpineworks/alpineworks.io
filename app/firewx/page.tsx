import VanityPage from "@/components/go-vanity/vanity";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const repoName = "firewx";

  // firewx is a multi-module repository: the root module and the fwi, nfdrs and
  // fetch submodules all live in this one repo. The go-import prefix is the
  // repository root (alpineworks.io/firewx), so the go command resolves any
  // submodule or subpackage back to this repository by walking up the path.
  return {
    title: `${repoName} - AlpineWorks`,
    other: {
      "go-import": `alpineworks.io/${repoName} git https://github.com/alpineworks/${repoName}`,
      "go-source": `alpineworks.io/${repoName} https://github.com/alpineworks/${repoName} https://github.com/alpineworks/${repoName}/tree/main{/dir} https://github.com/alpineworks/${repoName}/blob/main{/dir}/{file}#L{line}`,
    },
  };
}

export default function Firewx() {
  return (
    <>
      <VanityPage repoName="firewx" />
    </>
  );
}
