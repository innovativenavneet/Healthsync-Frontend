import { HOME_TEXT } from '../../../constants'
import { ConsultationTranscribeModal } from '../../appointment'
import { AuthModal } from '../../auth'
import { EmailModal } from '../../chat'
import { CreatePatientModal } from '../../patient'
import type { PatientRecord } from '../../../shared/types'

interface DashboardModalsProps {
  patients: PatientRecord[]
  isAuthModalOpen: boolean
  isCreatePatientOpen: boolean
  isEmailOpen: boolean
  isTranscribeOpen: boolean
  onCloseAuth: () => void
  onCloseCreatePatient: () => void
  onCloseEmail: () => void
  onCloseTranscribe: () => void
  onOpenCreatePatient: () => void
  onOpenEmail: () => void
  onOpenTranscribe: () => void
  onNotice: (message: string) => void
  onRefresh: () => Promise<void>
}

export function DashboardModals(props: DashboardModalsProps) {
  return (
    <>
      <AuthModal
        open={props.isAuthModalOpen}
        onClose={props.onCloseAuth}
        onAuthenticated={props.onNotice}
        onOpenCreatePatient={props.onOpenCreatePatient}
        onOpenEmail={props.onOpenEmail}
        onOpenTranscribe={props.onOpenTranscribe}
      />
      <CreatePatientModal
        open={props.isCreatePatientOpen}
        onClose={props.onCloseCreatePatient}
        onCreated={() => {
          props.onNotice(HOME_TEXT.patientCreatedNotice)
          void props.onRefresh()
        }}
      />
      <EmailModal
        open={props.isEmailOpen}
        onClose={props.onCloseEmail}
        onSent={props.onNotice}
      />
      <ConsultationTranscribeModal
        open={props.isTranscribeOpen}
        patients={props.patients}
        onClose={props.onCloseTranscribe}
        onTranscribed={() => void props.onRefresh()}
      />
    </>
  )
}
