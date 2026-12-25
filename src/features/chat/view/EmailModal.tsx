import { CHAT_TEXT } from '../../../constants'
import { Modal } from '../../../shared/components'
import { useEmailController } from '../controller/useEmailController'
import { EmailFormPanel } from './EmailFormPanel'

interface EmailModalProps {
  open: boolean
  initialPatientId?: string | null
  onClose: () => void
  onSent?: (message: string) => void
}

export function EmailModal({
  open,
  initialPatientId,
  onClose,
  onSent,
}: EmailModalProps) {
  const ctrl = useEmailController(open, initialPatientId, onSent, onClose)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={CHAT_TEXT.emailModalTitle}
      subtitle={CHAT_TEXT.emailModalSubtitle}
    >
      <EmailFormPanel
        patients={ctrl.patients}
        selectedPatient={ctrl.selectedPatient}
        patientId={ctrl.patientId}
        subject={ctrl.subject}
        message={ctrl.message}
        loadingPatients={ctrl.loadingPatients}
        sending={ctrl.sending}
        error={ctrl.error}
        onPatientChange={ctrl.setPatientId}
        onSubjectChange={ctrl.setSubject}
        onMessageChange={ctrl.setMessage}
        onSubmit={ctrl.handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}
