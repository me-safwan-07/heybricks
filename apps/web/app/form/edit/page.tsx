"use client";

import { useState } from "react";
import { state, store, StoreContext } from "../../contants";
import BuilderLeftSidebar from "./components/BuilderLeftSidebar";
import { BuilderNavBar } from "./components/BuilderNavBar";
import SidebarToggle from "./components/SidebarToggle";
import BuilderRightSidebar from "./components/BuilderRightSidebar";
import { BuilderCompose } from "@/modules/form/Builder/Compose";

const FormPage = () => {
    const [leftCollapsed, setLeftCollapsed] = useState(false);
    const [rightHidden, setRightHidden] = useState(false);

    return (
        <StoreContext.Provider value={store}>
            <div className="bg-background flex h-screen flex-col">
                <BuilderNavBar />

                <main className="flex h-[calc(100vh-3.5rem)] flex-1 sm:gap-2 sm:px-2 sm:pb-2">
                    {state.activeTabName !== 'logic' && (
                        <BuilderLeftSidebar 
                            collapsed={leftCollapsed}
                            onToggle={() => setLeftCollapsed(v => !v)}
                            />
                        )}
                    <div className="relative isolate flex min-w-0 flex-1">
                        {leftCollapsed && state.activeTabName !== 'logic' && (
                            <div className="absolute left-2 top-2 z-10 max-lg:hidden">
                                <SidebarToggle
                                    side="left"
                                    expanded={false}
                                    onClick={() => setLeftCollapsed(false)}
                                />
                            </div>
                        )}
                        {rightHidden && (
                            <div className="absolute right-2 top-2 z-10 max-lg:hidden">
                                <SidebarToggle
                                    side="right"
                                    expanded={false}
                                    onClick={() => setRightHidden(false)}
                                    />
                            </div>
                        )}
                        <div className="relative z-0 flex min-w-0 flex-1">
                            {/* {state.activeTabName === 'logic' ? <LogicFlow /> : <BuilderCompose />} */}

                            <BuilderCompose />
                        </div>
                    </div>
                    <BuilderRightSidebar hidden={rightHidden} onToggle={() => setRightHidden(v => !v)} />
                </main>
            </div>
        </StoreContext.Provider>
    )
}

export default FormPage;