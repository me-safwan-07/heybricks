"use client";

import { IconBolt, IconChevronLeft, IconChevronRight, IconDatabase, IconListDetails, IconPlayerPlay, IconSend2, IconSettings, IconShare } from "@tabler/icons-react"
import Link from "next/link"
import { form, isMobile, project, projectId, workspace, workspaceId } from "@/app/contants"
import { Tooltip } from "@/modules/ui/components/tooltip";
import { Button } from "@/modules/ui/components/button";
import { WorkspaceAccount } from "./WorkspaceAccount";

export const BuilderNavBar = () => {
    return (
        <div className="flex h-14 items-center justify-between px-2">
            <nav aria-label="breadcrumb" className="flex">
                <ol className="text-secondary flex flex-wrap items-center gap-1.5 break-words text-sm">
                    {isMobile ? (
                        <li className="text-primary">
                            <Link
                                role="link"
                                aria-disabled="true"
                                aria-current="page"
                                className="line-clamp-1 flex h-6 max-w-40 items-center gap-x-2 sm:h-auto sm:max-w-max"
                                href="/form/">
                                <IconChevronLeft className="h-5 w-5" />
                                {form.name}
                            </Link>
                        </li>
                    ) : (
                        <>
                            <li>
                                <Link
                                className="hover:text-primary transition-colors"
                                href={`/workspace/${workspaceId}/`}
                            >
                                {workspace?.name}
                                </Link>
                            </li>

                            <li role="presentation" aria-hidden="true">
                                <IconChevronRight className="h-3.5 w-3.5" />
                            </li>

                            <li>
                                <Link
                                    href={`/workspace/${workspaceId}/project/${projectId}/`}
                                    className="hover:text-primary transition-colors"
                                >
                                    {project?.name}
                                </Link>
                            </li>

                            <li role="presentation" aria-hidden="true">
                                <IconChevronRight className="h-3.5 w-3.5" />
                            </li>

                            <li className="text-primary">
                            
                            <button
                                type="button"
                                aria-current="page"
                                className="font-normal underline-offset-4 hover:underline"
                                // TODO: add the handleRename function
                                onClick={() => {}}>
                                {form?.name}
                                </button>
                            </li>
                        </>
                    )}
                </ol>
            </nav>


            <div className="flex h-9 items-center gap-4">
                <div className="flex items-center gap-1">
                    <Tooltip label={"Preview"}>
                        <Button.Link size="md" iconOnly onClick={() => {}}>
                        <IconPlayerPlay className="h-5 w-5" />
                        </Button.Link>
                    </Tooltip>

                    <Button.Link
                        className="block sm:hidden"
                        size="md"
                        iconOnly
                        // onClick={() => openModal('BuilderLeftSidebarModal')}
                    >
                        <IconListDetails className="h-5 w-5" />
                    </Button.Link>

                    <Tooltip label={"Share"}>
                        <Button.Link
                        className="hidden sm:block"
                        size="md"
                        iconOnly
                        // onClick={() => handleNavigateTo('share')}
                        >
                        <IconShare className="h-5 w-5" />
                        </Button.Link>
                    </Tooltip>

                    <Tooltip label={"Integrations"}>
                        <Button.Link
                        className="hidden sm:block"
                        size="md"
                        iconOnly
                        // onClick={() => handleNavigateTo('integrations')}
                        >
                        <IconBolt className="h-5 w-5" />
                        </Button.Link>
                    </Tooltip>

                    <Tooltip label={"Submissions"}>
                        <Button.Link
                        className="hidden sm:block"
                        size="md"
                        iconOnly
                        // onClick={() => handleNavigateTo('submissions')}
                        >
                        <IconDatabase className="h-5 w-5" />
                        </Button.Link>
                    </Tooltip>

                    <Tooltip label={"Settings"}>
                        <Button.Link
                        className="hidden sm:block"
                        size="md"
                        iconOnly
                        // onClick={() => handleNavigateTo('settings')}
                        >
                        <IconSettings className="h-5 w-5" />
                        </Button.Link>
                    </Tooltip>
                </div>

                <Button
                    size="md"
                    // disabled={!form?.canPublish || state.isSyncing}
                    // loading={loading}
                    // onClick={handlePublish}
                >
                    <IconSend2 className="h-5 w-5" />
                    Publish
                </Button>

                <div className="hidden items-center gap-4 sm:flex">
                    <div className="bg-accent-light h-6 w-px"></div>

                    <WorkspaceAccount
                        className="p-0! hover:bg-transparent! hover:outline-none! **:data-[slot=avatar]:h-9 **:data-[slot=avatar]:w-9"
                        containerClassName="!p-0 border-none flex items-center"
                        isNameVisible={false}
                    />
                </div>
            </div>
        </div>
    )
}

