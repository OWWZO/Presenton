"use client";

import React from "react";
import { LayoutDashboard, Star, Brain, Settings, UsersRound } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import TemplateNavIcon from "./TemplateNavIcon";



export const defaultNavItems = [
    { key: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { key: "templates" as const, label: "Standard", icon: Star },
    { key: "designs" as const, label: "Smart", icon: Brain },
    { key: "community" as const, label: "Community", icon: UsersRound },



];
export const BelongingNavItems = [
    { key: "settings" as const, label: "Settings", icon: Settings },

]

type DashboardSidebarProps = {
    showCommunity?: boolean;
    showTemplates?: boolean;
};

const DashboardSidebar = ({
    showCommunity = true,
    showTemplates = true,
}: DashboardSidebarProps) => {
    const pathname = usePathname();

    return (
        <aside
            className={`sticky top-0 flex h-screen w-[114px] shrink-0 flex-col justify-between border-r border-border bg-muted px-4 py-8 ${pathname === "/admin" ? "max-sm:w-[64px] max-sm:px-2 max-sm:[&_span]:hidden" : ""}`}
            aria-label="Dashboard sidebar"
        >
            <div>

                <Link href={`/dashboard`} className="flex items-center  pb-6 border-b border-border   gap-2    ">
                    <div className="bg-primary rounded-full cursor-pointer p-1 flex justify-center items-center mx-auto">
                        <img src="/logo-with-bg.png" alt="T0 Office logo" className="h-[40px] object-contain w-full" />
                    </div>
                </Link>
                <nav className="pt-6 font-manrope" aria-label="Dashboard sections">
                    <div className="  space-y-6">

                        {/* Dashboard */}
                        <Link
                            prefetch={false}
                            href={`/dashboard`}
                            className={[
                                "flex flex-col tex-center items-center gap-2  transition-colors",
                                pathname === "/dashboard" ? "text-primary" : "text-muted-foreground",
                            ].join(" ")}
                            aria-label="Dashboard"
                            title="Dashboard"
                        >
                            <LayoutDashboard className={["h-4 w-4", pathname === "/dashboard" ? "text-primary" : "text-muted-foreground"].join(" ")} />
                            <span className="text-[11px] text-foreground">Dashboard</span>
                        </Link>
                        {showTemplates ? 
                        // <Link
                        //     prefetch={false}
                        //     href={`/templates`}
                        //     className={[
                        //         "flex flex-col tex-center items-center gap-2  transition-colors",
                        //         pathname === "/templates" ? "" : "ring-transparent",
                        //     ].join(" ")}
                        //     aria-label="Templates"
                        //     title="Templates"
                        // >
                        //     <div className="flex flex-col cursor-pointer tex-center items-center gap-2  transition-colors">
                        //         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={`${pathname === "/templates" ? "#5146E5" : "#475569"}`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M4 14h6" /><path d="M4 2h10" /><rect x="4" y="18" width="16" height="4" rx="1" /><rect x="4" y="6" width="16" height="4" rx="1" /></svg>
                        //         <span className="text-[11px] text-slate-800">Templates</span>
                        //     </div>
                        // </Link> 
                        <Link
              prefetch={false}
              href="/templates"
              className="flex flex-col text-center items-center gap-2 transition-colors"
              aria-label="Standard templates"
              title="Standard"
            >
              <TemplateNavIcon active={pathname === "/templates"} />
              <span className="text-[11px] text-foreground">Templates</span>
            </Link>
                        : null}
                        {showCommunity ? <Link
                            prefetch={false}
                            href="/community"
                            className="flex flex-col items-center gap-2 text-center transition-colors"
                            aria-label="Community"
                            title="Community"
                        >
                            <UsersRound className={`h-4 w-4 ${pathname === "/community" ? "text-primary" : "text-muted-foreground"}`} />
                            <span className="text-[11px] text-foreground">Community</span>
                        </Link> : null}

                    </div>
                </nav>
            </div>

            <div className="border-t border-border pt-5 font-manrope">
                  <Link
                    href="/settings"
                    aria-label="Settings"
                    className="flex flex-col items-center gap-2 transition-colors"
                >
                    <Settings className="h-4 w-4" />
                    <span className="text-[11px] text-foreground">Settings</span>
                </Link>
            </div>

        </aside>
    );
};

export default DashboardSidebar;
