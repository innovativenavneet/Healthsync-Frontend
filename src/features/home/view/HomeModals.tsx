import { HOME_TEXT } from '../../../constants'
import { ConsultationTranscribeModal } from '../../appointment'
import { AuthModal } from '../../auth'
import { EmailModal } from '../../chat'
import { AllPatientsModal, CreatePatientModal, PatientDetailModal } from '../../patient'
import type { useHomeController } from '../controller/useHomeController'

interface HomeModalsProps {
  ctrl: ReturnType<typeof useHomeController>
}

export function HomeModals({ ctrl }: HomeModalsProps) {
  return (
    <>
      <AuthModal
        open={ctrl.auth.isAuthModalOpen}
        onClose={ctrl.auth.closeAuthModal}
        onAuthenticated={ctrl.showNotice}
        onOpenCreatePatient={() => ctrl.setIsCreatePatientOpen(true)}
        onOpenEmail={() => ctrl.openEmailModal(null)}
        onOpenTranscribe={() => ctrl.openTranscribeModal(null)}
      />

      <CreatePatientModal
        open={ctrl.isCreatePatientOpen}
        onClose={() => ctrl.setIsCreatePatientOpen(false)}
        onCreated={() => {
          ctrl.showNotice(HOME_TEXT.patientCreatedNotice)
          void ctrl.patientsCtrl.loadPatients()
        }}
      />

      <AllPatientsModal
        open={ctrl.isAllPatientsOpen}
        patients={ctrl.patientsCtrl.livePatients || []}
        consultations={ctrl.consultations}
        onClose={() => ctrl.setIsAllPatientsOpen(false)}
        onViewDetails={(patient) => {
          ctrl.setIsAllPatientsOpen(false)
          ctrl.handleViewPatientDetails({
            id: patient._id,
            name: patient.name,
            age: '',
            gender: patient.gender || '',
            condition: '',
            raw: patient,
          })
        }}
      />

      <PatientDetailModal
        open={Boolean(ctrl.selectedPatient)}
        patientId={ctrl.selectedPatient?._id || null}
        initialPatient={ctrl.selectedPatient}
        onClose={() => ctrl.setSelectedPatient(null)}
        onUpdated={() => void ctrl.patientsCtrl.loadPatients()}
        onEmailPatient={(id) => {
          ctrl.setSelectedPatient(null)
          ctrl.openEmailModal(id)
        }}
        onTranscribePatient={(id) => {
          ctrl.setSelectedPatient(null)
          ctrl.openTranscribeModal(id)
        }}
      />

      <EmailModal
        open={ctrl.isEmailOpen}
        initialPatientId={ctrl.emailPatientId}
        onClose={() => ctrl.setIsEmailOpen(false)}
        onSent={ctrl.showNotice}
      />

      <ConsultationTranscribeModal
        open={ctrl.isTranscribeOpen}
        patients={ctrl.patientsCtrl.livePatients || []}
        consultations={ctrl.consultations}
        initialPatientId={ctrl.transcribePatientId}
        onClose={() => ctrl.setIsTranscribeOpen(false)}
        onTranscribed={() => {
          void ctrl.loadTranscriptionsCount()
          void ctrl.loadConsultations()
        }}
      />
    </>
  )
}
