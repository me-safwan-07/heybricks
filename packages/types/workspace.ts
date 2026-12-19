import { FormModel } from "./form"


export interface ProjectType {
  id: string
  teamId: string
  name: string
  ownerId: string
  formCount: number
  isOwner?: boolean
  members: string[]
  forms: FormModel
}