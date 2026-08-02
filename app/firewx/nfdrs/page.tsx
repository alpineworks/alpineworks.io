import VanityPage from "@/components/go-vanity/vanity";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  // nfdrs is a submodule inside the firewx repository. The go-import prefix is
  // the repository root (alpineworks.io/firewx), so the go command clones the
  // repo and finds the nfdrs submodule from its nfdrs/vX.Y.Z tags. This page
  // must exist: the go command does not fall through a 404 to the parent path
  // for a separate module.
  return {
    title: "firewx/nfdrs - AlpineWorks",
    other: {
      "go-import": "alpineworks.io/firewx git https://github.com/alpineworks/firewx",
      "go-source":
        "alpineworks.io/firewx https://github.com/alpineworks/firewx https://github.com/alpineworks/firewx/tree/main{/dir} https://github.com/alpineworks/firewx/blob/main{/dir}/{file}#L{line}",
    },
  };
}

export default function FirewxNfdrs() {
  return <VanityPage repoName="firewx/nfdrs" />;
}
