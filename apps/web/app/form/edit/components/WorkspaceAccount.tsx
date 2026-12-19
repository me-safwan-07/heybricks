import { user } from '@/app/contants'
import { cn } from '@/lib/cn'
import { Avatar } from '@/modules/ui/components/avatar'
import { Button } from '@/modules/ui/components/button'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { IconChevronRight } from '@tabler/icons-react'
import { useTranslation } from 'react-i18next'

interface WorkspaceAccountProps {
    className?: string
    containerClassName?: string
    isNameVisible?: boolean
}

export const WorkspaceAccount = ({
    className,
    containerClassName,
    isNameVisible = true
}: WorkspaceAccountProps) => {
    const { t } = useTranslation()

    return (
        <div className={cn('border-accent-light border-t px-2.5 py-2.5 sm:py-2.5', containerClassName)}>
            <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                <Button.Link
                    className={cn(
                    'h-auto w-full px-3 py-2.5 sm:h-auto sm:px-2 sm:py-1.5 [&_[data-slot=button]]:justify-start [&_[data-slot=button]]:gap-x-3.5',
                    className
                    )}
                >
                    <Avatar
                        className="h-8 w-8"
                        src={user?.avatar}
                        fallback={user?.name}
                        data-slot="avatar"
                        // resize={{ width: 100, height: 100 }}
                    />
                    {isNameVisible && (
                    <div className="flex-1 text-left">
                        <div className="text-sm">{user?.name}</div>
                        <div className="text-secondary text-xs">{t('workspace.sidebar.viewProfile')}</div>
                    </div>
                    )}
                </Button.Link>
                </DropdownMenu.Trigger>

                <DropdownMenu.Portal>
                <DropdownMenu.Content
                    className="bg-foreground ring-accent-light isolate z-10 min-w-80 rounded-xl p-1.5 shadow-lg outline outline-1 outline-transparent ring-1 focus:outline-none lg:min-w-64"
                    align="start"
                    sideOffset={8}
                >
                    <DropdownMenu.Item className="focus-visible:outline-none">
                    <Button.Link
                        className="data-[highlighted]:bg-accent-light w-full [&_[data-slot=button]]:justify-start"
                        size="md"
                        // onClick={() => openModal('UserAccountModal')}
                    >
                        {t('workspace.sidebar.accountSettings')}
                    </Button.Link>
                    </DropdownMenu.Item>

                    {/* Locale switcher */}
                    <DropdownMenu.Sub>
                    <DropdownMenu.SubTrigger asChild>
                        <Button.Link
                        className="data-highlighted:bg-accent-light data-[state=open]:bg-accent-light hidden w-full sm:block [&_[data-slot=button]]:justify-between"
                        size="md"
                        >
                        {t('workspace.sidebar.language')}
                        <IconChevronRight className="text-secondary h-4.5 w-4.5" />
                        </Button.Link>
                    </DropdownMenu.SubTrigger>

                    {/* <DropdownMenu.Portal>
                        <DropdownMenu.SubContent
                        className="bg-foreground ring-accent-light isolate z-10 min-w-80 rounded-xl p-1.5 shadow-lg outline outline-1 outline-transparent ring-1 focus:outline-none lg:min-w-64"
                        sideOffset={8}
                        alignOffset={-8}
                        >
                        {LOCALE_OPTIONS.map(l => (
                            <DropdownMenu.Item
                            key={l.value}
                            className="text-primary data-[highlighted]:bg-accent-light grid cursor-pointer grid-cols-[theme(spacing.5),1fr] items-center gap-x-2.5 rounded-lg px-3 py-2.5 text-base/6 outline-none focus-visible:outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 sm:grid-cols-[theme(spacing.4),1fr] sm:px-2 sm:py-1.5 sm:text-sm/6"
                            onClick={() => handleLanguageChange(l.value)}
                            >
                            {i18n.language === l.value ? (
                                <IconCheck className="text-secondary h-[1.125rem] w-[1.125rem]" />
                            ) : (
                                <i />
                            )}

                            <div>
                                <div
                                className="text-primary text-sm/[1.4rem] font-medium"
                                data-slot="label"
                                >
                                {t(l.label)}
                                </div>
                                <div className="text-secondary text-xs" data-slot="translated">
                                {t(l.translated)}
                                </div>
                            </div>
                            </DropdownMenu.Item>
                        ))}
                        </DropdownMenu.SubContent>
                    </DropdownMenu.Portal> */}
                    </DropdownMenu.Sub>

                    {/* Appearance switcher */}
                    <DropdownMenu.Sub>
                    <DropdownMenu.SubTrigger asChild>
                        <Button.Link
                        className="data-[highlighted]:bg-accent-light data-[state=open]:bg-accent-light hidden w-full sm:block [&_[data-slot=button]]:justify-between"
                        size="md"
                        >
                        {t('workspace.appearance.title')}
                        <IconChevronRight className="text-secondary h-[1.125rem] w-[1.125rem]" />
                        </Button.Link>
                    </DropdownMenu.SubTrigger>

                    {/* <DropdownMenu.Portal>
                        <DropdownMenu.SubContent
                        className="bg-foreground ring-accent-light isolate z-10 min-w-80 rounded-xl p-1.5 shadow-lg outline outline-1 outline-transparent ring-1 focus:outline-none lg:min-w-64"
                        sideOffset={8}
                        alignOffset={-8}
                        >
                        {APPEARANCE_OPTIONS.map(l => (
                            <DropdownMenu.Item
                            key={l.value}
                            className="text-primary data-[highlighted]:bg-accent-light grid cursor-pointer grid-cols-[theme(spacing.5),1fr] items-center gap-x-2.5 rounded-lg px-3 py-2.5 text-base/6 outline-none focus-visible:outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 sm:grid-cols-[theme(spacing.4),1fr] sm:px-2 sm:py-1.5 sm:text-sm/6"
                            onClick={() => setAppearance(l.value)}
                            >
                            {appearance === l.value ? (
                                <IconCheck className="text-secondary h-[1.125rem] w-[1.125rem]" />
                            ) : (
                                <i />
                            )}

                            <div className="text-primary text-sm/[1.4rem] font-medium" data-slot="label">
                                {t(l.label)}
                            </div>
                            </DropdownMenu.Item>
                        ))}
                        </DropdownMenu.SubContent>
                    </DropdownMenu.Portal> */}
                    </DropdownMenu.Sub>

                        {/* TODO: add the logout function */}
                    <DropdownMenu.Item className="focus-visible:outline-none" onClick={() => {}}>
                    <Button.Link className="data-highlighted:bg-accent-light w-full [&_[data-slot=button]]:justify-start">
                        {t('workspace.sidebar.logout')}
                    </Button.Link>
                    </DropdownMenu.Item>

                    <DropdownMenu.Separator className="bg-accent-light mx-2 mb-1 mt-2 h-px sm:mx-2" />

                    {/* <DropdownMenu.Item className="focus-visible:outline-none">
                    <div className="text-secondary px-3 py-2.5 text-sm/6 sm:px-2 sm:py-2">
                        {t('workspace.sidebar.version', { version: PACKAGE_VERSION })}
                    </div>
                    </DropdownMenu.Item> */}
                </DropdownMenu.Content>
                </DropdownMenu.Portal>
            </DropdownMenu.Root>
            </div>
    )
}