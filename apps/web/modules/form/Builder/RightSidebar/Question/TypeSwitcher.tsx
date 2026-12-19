"use client";

import { Select } from "@/modules/ui/components/select"
import { useMemo } from "react"
import { FieldKindEnum } from "@heybricks/types/enums/form"
import { STANDARD_FIELD_CONFIGS } from "@/lib/constants"
import { useTranslation } from "react-i18next"

export const TypeSwitcher = () => {
    const { t } = useTranslation()

    // const isDisabled = useMemo(() => DISABLED_KINDS.includes(field.kind))

    const options = useMemo(() => {
        const configs = STANDARD_FIELD_CONFIGS
        
        return configs.map(row => ({
            value: row.kind,
            icon: (
                <span
                    aria-hidden
                    className="h-6 w-6 rounded bg-current p-0.5"
                    style={{
                        maskImage: `url("${row.icon.src}")`,
                        WebkitMaskImage: `url("${row.icon.src}")`,
                        maskPosition: 'center',
                        maskRepeat: 'no-repeat',
                        maskSize: 'contain',
                        WebkitMaskPosition: 'center',
                        WebkitMaskRepeat: 'no-repeat',
                        WebkitMaskSize: 'contain'
                    }}
                />
            ),
            label: t(row.label),
            disabled:
                row.kind === FieldKindEnum.PAYMENT
                // state.fiel
        }))
    }, [t])

    return (
        <div className="border-accent-light mb-4 border-b pb-4">
            <Select 
                className="w-full"
                contentProps={{
                    position: 'popper'
                }}
                // disabled={isDisabled}
                options={options}
                value={""}

            />
        </div>
    )
}