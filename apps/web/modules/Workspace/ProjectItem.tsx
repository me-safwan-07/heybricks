import { workspaceId } from "@/app/contants"
import Link from "next/link"
import { ProjectType } from "@heybricks/types/workspace"
import { Dropdown } from "../ui/components/drop-down"
import { Button } from "../ui/components/button"
import { Tooltip } from "../ui/components/tooltip"
import { IconDots, IconTag, IconTrash } from "@tabler/icons-react"
import { useTranslation } from "react-i18next"

interface ProjectItemProps {
  project: ProjectType
}

const PROJECT_ACTIONS = [
  {
    label: 'components.rename',
    icon: <IconTag className="h-4 w-4" />,
    value: 'rename'
  },
  {
    label: 'components.delete',
    icon: <IconTrash className="h-4 w-4" />,
    value: 'delete'
  }
]

export const ProjectItem = ({
    project
}: ProjectItemProps) => {
    const { t } = useTranslation()
    return (
        <Link
            className="hf-sidebar-link has-data-[state=open]:bg-accent-light group justify-between"
            href={`/workspace/${workspaceId}/project/${project.id}/`}
        >
            <span className="flex-1 truncate">{project.name}</span>

            <Dropdown
                contentProps={{
                className: 'min-w-36 [&_[data-value=delete]]:text-error',
                side: 'bottom',
                sideOffset: 8,
                align: 'start'
                }}
                options={PROJECT_ACTIONS}
                multiLanguage
                // onClick={handleClick}
            >
                <Button.Link
                className="data-[state=open]:bg-accent-light h-5! w-5! rounded-md opacity-0 group-hover:opacity-100 data-[state=open]:opacity-100"
                size="sm"
                iconOnly
                >
                <Tooltip label={t('project.menuTip')}>
                    <IconDots className="text-secondary h-4 w-4" />
                </Tooltip>
                </Button.Link>
            </Dropdown>
        </Link>
    )
}