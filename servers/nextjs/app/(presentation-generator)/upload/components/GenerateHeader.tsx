"use client";

import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { IMAGE_PROVIDERS, LLM_PROVIDERS } from "@/utils/providerConstants";
import Wrapper from "@/components/Wrapper";

export default function GenerateHeader() {
  const config = useSelector((state: RootState) => state.userConfig.llm_config);
  const providers = [LLM_PROVIDERS[config.LLM || "openai"], config.DISABLE_IMAGE_GENERATION ? undefined : IMAGE_PROVIDERS[config.IMAGE_PROVIDER || ""]].filter((provider) => Boolean(provider?.icon));

  return (
    <header className="h-[66px] border-b border-border bg-card">
      <Wrapper className="flex h-full items-center justify-between gap-3 px-4 sm:px-10 lg:px-20">
        <Link href="/dashboard" aria-label="Presenton dashboard" className="shrink-0 rounded-full focus-visible:ring-2 focus-visible:ring-ring"><Image src="/logo-with-bg.png" alt="Presenton" width={40} height={41} /></Link>
        <div className="flex h-[42px] items-center gap-2 rounded-full border border-border bg-card px-2 font-manrope text-sm text-foreground sm:gap-[18px] sm:px-3">
          <Link href="/settings" aria-label="Configure AI providers" className="flex items-center gap-1.5 rounded-full p-1.5 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex items-center" aria-hidden="true">{providers.map((provider, index) => <span key={`${provider!.value}-${index}`} className={`flex h-6 w-6 items-center justify-center overflow-hidden rounded-[4px] border border-border bg-background ${index ? "-ml-px rotate-[7deg]" : "-rotate-[6deg]"}`}><Image src={provider!.icon!} alt="" width={16} height={16} className="object-contain" /></span>)}</span>
            <span>{config.LLM === "presenton" ? "Presenton" : "BYOK"}</span>
          </Link>
          <span className="h-5 w-px bg-border" aria-hidden="true" />
        </div>
      </Wrapper>
    </header>
  );
}
