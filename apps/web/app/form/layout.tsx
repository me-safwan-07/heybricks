'use client'

import { cn } from "@/lib/cn"
import { Button } from "@/modules/ui/components/button"
import { IconMenu } from "@tabler/icons-react"
import { ReactNode } from "react"
import { WorkspaceSidebar } from "@/modules/Workspace/WorkspaceSidebar";
const WorkspaceLayout = ({
    children
}: {
    children: ReactNode
}) => {
    return (
        <>
            <div className={cn(
                'bg-foreground lg:bg-background relative isolate flex min-h-svh w-full max-lg:flex-col'
            )}>
                <WorkspaceSidebar />

                <main
                    className="flex flex-1 flex-col pb-2 lg:min-w-0 lg:pl-64 lg:pr-2 lg:pt-2"
                    data-slot="layout-main">
                    <div
                        className="lg:bg-foreground lg:ring-accent-light dark:lg:ring-input grow p-6 lg:rounded-lg lg:p-10 lg:shadow-sm lg:ring-1"
                        data-slot="layout-container"
                    >
                        <div className="mx-auto flex min-h-full max-w-6xl flex-col" data-slot="layout-inner">
                            <div className="mb-6 flex items-center justify-between lg:hidden">
                                <Button.Link
                                    size="md"
                                    className="-ml-2"
                                    iconOnly
                                    // onClick={() => openModal('WorkspaceSidebarModal')}
                                >
                                    <IconMenu />
                                </Button.Link>

                                {/* <WorkspaceAccount
                                className="!p-0 hover:!bg-transparent hover:!outline-none [&_[data-slot=avatar]]:h-9 [&_[data-slot=avatar]]:w-9"
                                containerClassName="!p-0 border-none flex items-center"
                                isNameVisible={false}
                                /> */}
                            </div>
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </>
    )
}

export default WorkspaceLayout