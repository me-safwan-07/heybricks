import { isMobile, store } from "@/app/contants"
import { cn } from "@/lib/cn"
import { Welcome } from "./Blocks/Welcome"
import { FieldKindEnum } from "@heybricks/types/enums/form"
import { FullName } from "./Blocks/FullName"
import { Statement } from "./Blocks/Statement"

const Fields = () => {
    const field = store.state.currentField;

    if (!field) {
        return null
    }

    switch (field.kind) {
        case FieldKindEnum.FULL_NAME:
            return (
                <FullName key={field.id} field={field} locale={"en-US"} />
            )
        case FieldKindEnum.WELCOME:
            return <Welcome key={field.id} field={field} locale="en-US" />
        
        default:
            return (
                <Statement key={field.id} field={field} locale={"en-US"} />
            )
    }
}

export const BuilderCompose = () => {
    return (
        <div
            className={cn('compose', {
                'compose-mobile': isMobile
            })}
        >
            <div className="heyform-root">
                <div className="heyform-wrapper">
                    <div className="heyform-header">
                        <div className="heyform-header-wrapper">
                            <div className="heyform-header-left"></div>
                            <div className="heyform-header-right"></div>
                        </div>
                    </div>

                    <div className="compose-container heyform-body">
                        <Fields />
                    </div>
                </div>
            </div>
        </div>
    )
}