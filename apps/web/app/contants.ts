import { createContext } from 'react'

import {
    FieldKindEnum,
    FieldLayoutAlignEnum,
    FormKindEnum,
    FormStatusEnum,
    InteractiveModeEnum
} from '@heybricks/types/enums/form'
import type {
    FormField,
    FormModel,
    HiddenField,
    Variable
} from '@heybricks/types/form'

export const isMobile = false

export const user = {
    avatar: "",
    name: "Muhammed Safwan"
}

export const form = {
    name: "Projextly Primary League",
    canPublish: true,
    id: "welcome",
    kind: FieldKindEnum.WELCOME,
    title: "Welcome to Projextly",
    description: "Build a better project workflow with your team.",
    properties: {
        buttonText: "Get started"
    },
    layout: {
        align: FieldLayoutAlignEnum.INLINE
    },
    nextFieldId: 'full-name'
}

export const formFields: FormField[] = [
    form,
    {
        id: 'full-name',
        kind: FieldKindEnum.FULL_NAME,
        title: 'What is your name?',
        description: 'Please enter your first and last name.',
        validations: {
            required: true
        },
        nextFieldId: 'email',
        layout: {
            align: FieldLayoutAlignEnum.INLINE
        }
    },
    {
        id: 'email',
        kind: FieldKindEnum.EMAIL,
        title: 'What is your email address?',
        description: 'We will only use it for this test.',
        validations: {
            required: true
        },
        nextFieldId: 'project-type',
        layout: {
            align: FieldLayoutAlignEnum.INLINE
        }
    },
    {
        id: 'project-type',
        kind: FieldKindEnum.MULTIPLE_CHOICE,
        title: 'Which project type do you need?',
        description: 'Choose one option.',
        validations: {
            required: true
        },
        properties: {
            allowMultiple: false,
            choices: [
                { id: 'website', label: 'Website' },
                { id: 'mobile-app', label: 'Mobile app' },
                { id: 'dashboard', label: 'Dashboard' }
            ]
        },
        nextFieldId: 'contact-permission',
        layout: {
            align: FieldLayoutAlignEnum.INLINE
        }
    },
    {
        id: 'contact-permission',
        kind: FieldKindEnum.YES_NO,
        title: 'Can we contact you about this project?',
        validations: {
            required: true
        },
        properties: {
            buttonText: 'Continue'
        },
        nextFieldId: 'satisfaction',
        layout: {
            align: FieldLayoutAlignEnum.INLINE
        }
    },
    {
        id: 'satisfaction',
        kind: FieldKindEnum.RATING,
        title: 'How would you rate your experience?',
        validations: {
            required: true,
            min: 1,
            max: 5
        },
        properties: {
            shape: 'star',
            total: 5,
            start: 1
        },
        nextFieldId: 'launch-date',
        layout: {
            align: FieldLayoutAlignEnum.INLINE
        }
    },
    {
        id: 'launch-date',
        kind: FieldKindEnum.DATE,
        title: 'When would you like to launch?',
        validations: {
            required: true
        },
        properties: {
            format: 'YYYY-MM-DD',
            allowTime: false
        },
        nextFieldId: 'thank-you',
        layout: {
            align: FieldLayoutAlignEnum.INLINE
        }
    },
    {
        id: 'thank-you',
        kind: FieldKindEnum.THANK_YOU,
        title: 'Thank you!',
        description: 'Your test response has been recorded.',
        properties: {
            buttonText: 'Done',
            enableShareIcon: true,
            enableCompleteTime: true
        },
        layout: {
            align: FieldLayoutAlignEnum.INLINE
        }
    }
]

export const hiddenFields: HiddenField[] = [
    {
        id: 'source',
        name: 'source'
    },
    {
        id: 'campaign',
        name: 'campaign'
    }
]

export const variables: Variable[] = [
    {
        id: 'project-name',
        name: 'projectName',
        kind: 'string',
        value: 'Projextly',
        logics: []
    },
    {
        id: 'budget',
        name: 'budget',
        kind: 'number',
        value: 5000,
        logics: []
    }
]

export const projectId = "f3ab12df-606b-42fa-bcb2-6ad783c5683e"

export const testFormData: FormModel & { canPublish: boolean } = {
    id: 'form-test-001',
    teamId: 'team-test-001',
    projectId,
    memberId: 'member-test-001',
    name: 'Projextly Primary League',
    interactiveMode: InteractiveModeEnum.GENERAL,
    kind: FormKindEnum.SURVEY,
    settings: {
        locale: 'en',
        languages: ['en'],
        enableProgress: true,
        enableQuestionList: true,
        enableNavigationArrows: true,
        enableExpirationDate: false,
        enableTimeLimit: false,
        enableEmailNotification: true,
        notificationRecipients: ['team@projextly.test'],
        filterSpam: true,
        enableQuotaLimit: true,
        quotaLimit: 100
    },
    fields: formFields,
    hiddenFields,
    variables,
    logics: [],
    translations: {
        en: {
            title: 'Projextly Primary League'
        }
    },
    themeSettings: {
        logo: '',
        theme: {
            fontFamily: 'Arial',
            screenFontSize: 'normal',
            fieldFontSize: 'normal',
            backgroundColor: '#ffffff',
            buttonBackground: '#111111',
            buttonTextColor: '#ffffff'
        }
    },
    retentionAt: 0,
    status: FormStatusEnum.NORMAL,
    draft: false,
    submissionCount: 42,
    updatedAt: 1766052000000,
    canPublish: true
}

export const state = {
    activeTabName: '',
    currentField: form,
    form: testFormData,
    isSyncing: false,
    isSaving: false,
    isPublishing: false,
    isPreviewOpen: false,
    selectedFieldId: form.id
}

export const store = {
    state: {
        ...state,
        form: testFormData,
        fields: formFields,
        references: formFields,
        variables,
        hiddenFields
    },
    dispatch: () => undefined
}

export const StoreContext = createContext(store)
export const Project = [
    {
        id: "aasfsdasfasdfas",
        name: "Projextly Project",
        forms: formFields
    },
    {
        id: "dadfasdfaewrarf",
        name: "PBL"
    }
]

export const workspace = {
    name: "Projextly",
    isOwner: false,
    projects: Project,
}



export const workspaceId = "43dc256f-e213-4f56-94cb-a8ee067f5a4b"