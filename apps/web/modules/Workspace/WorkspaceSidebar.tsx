import { workspace, workspaceId } from "@/app/contants"
import { cn } from "@/lib/cn"
import { IconHome, IconLocation, IconPlus, IconSearch, IconSettings, IconUsers } from "@tabler/icons-react"
import Link from "next/link"
import { FC, ForwardRefExoticComponent } from "react"
import { useTranslation } from "react-i18next"
import { Tooltip } from "../ui/components/tooltip"
import { Button } from "../ui/components/button"
import helper from "@/lib/utils/helper"
import { ProjectItem } from "./ProjectItem"
import { WorkspaceAccount } from "@/app/form/edit/components/WorkspaceAccount"

interface LinkProps {
  href: string
  icon: ForwardRefExoticComponent<any>
  label: string
}

const RESOURCE_LINKS = [
  {
    icon: IconLocation,
    title: 'workspace.sidebar.gettingStarted',
    href: 'https://docs.heyform.net/quickstart/create-a-form'
  }
]

const NavLink: FC<LinkProps> = ({ href, icon: Icon, label }) => {
    return (
        <Link
            className={cn('hf-sidebar-link')}
            href={href}
        >
           <Icon className="hf-sidebar-link-icon" data-slot="icon" />
            <span className="truncate">{label}</span>
        </Link>
    )
}

export const WorkspaceSidebar = () => {
    const { t } = useTranslation()

    return (
        <div
            className="fixed inset-y-0 left-0 w-64 transition-transform duration-300 max-lg:hidden"
            data-slot="layout-sidebar"
        >
            <div className="max-lg:bg-foreground flex h-full flex-col max-lg:rounded-lg">
                <div className="border-accent-light border-b p-4">
                    {/* <WorkspaceSwitcher /> */}
                </div>

                <div className="scrollbar flex min-h-0 flex-1 flex-col p-4">
                    <nav className="flex flex-col gap-y-0.5">
                        {/* Home */}
                        <NavLink href={`/workspace/${workspaceId}/`} icon={IconHome} label={t('dashboard.title')} />

                        {/* Search */}
                        <button
                            className="hf-sidebar-link"
                            data-state="inactive"
                            // onClick={() => openModal('SearchModal')}
                        >
                            <IconSearch className="hf-sidebar-link-icon" data-slot="icon" />
                            <span className="truncate">{t('workspace.sidebar.search')}</span>
                        </button>

                        {/* Members */}
                        <NavLink
                            href={`/workspace/${workspaceId}/members`}
                            icon={IconUsers}
                            label={t('members.title')}
                        />

                        {workspace.isOwner && (
                            <>
                                {/* Settings */}
                                <NavLink
                                    href={`/workspace/${workspaceId}/settings`}
                                    icon={IconSettings}
                                    label={t('settings.title')}
                                />
                            </>
                        )}
                    </nav>

                    <div className="group/projects mt-8 flex flex-col gap-0.5">
                        <div className="text-secondary mb-1 flex items-center justify-between px-2 text-xs/6 font-medium">
                            <h3>{t('workspace.sidebar.projects')}</h3>
                            <Tooltip label={t('project.creation.title')}>
                                <Button.Link
                                    className={cn(
                                    'text-secondary -mr-1 h-6! w-6! rounded-md opacity-0 group-hover/projects:opacity-100',
                                    {
                                        'opacity-100': helper.isEmpty(workspace?.projects)
                                    }
                                    )}
                                    size="sm"
                                    iconOnly
                                    // onClick={() => openModal('CreateProjectModal')}
                                >
                                    <IconPlus className="h-5 w-5" />
                                </Button.Link>
                            </Tooltip>
                        </div>

                        {helper.isValidArray(workspace?.projects) ? (
                            <nav>
                                {workspace!.projects.map(p => (
                                    <ProjectItem key={p.id} project={p} />
                                ))} 
                            </nav>
                        ) : (
                            <div className="px-3 sm:px-2">
                                <div className="text-secondary border-accent-light bg-foreground rounded-md border border-dashed p-2 text-xs">
                                    {t('workspace.sidebar.noProjects')}
                                </div>
                            </div>
                        )}
                    </div>

                    <div aria-hidden="true" className="mt-8 flex-1"></div>

                    <nav className="mt-8">
                        {RESOURCE_LINKS.map(row => (
                            <a
                            key={row.title}
                            href={row.href}
                            target="_blank"
                            rel="noreferrer"
                            className="hf-sidebar-link"
                            data-state="inactive"
                            >
                            <row.icon className="hf-sidebar-link-icon" />
                            <span className="truncate">{t(row.title)}</span>
                            </a>
                        ))}

                        {/* Changelog */}
                        {/* <ChangelogButton /> */}
                    </nav>
                </div>

                <WorkspaceAccount containerClassName="max-lg:hidden" />
            </div>
        </div>
    )
}

