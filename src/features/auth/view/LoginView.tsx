import { PASTED_AUTH_TEXT } from '../../../constants'
import { useAuthFormController } from '../controller/useAuthFormController'
import { PastedLoginPanel } from './PastedLoginPanel'
import { ScribeDemo } from './ScribeDemo'
import './auth-login-layout.css'
import './auth-login-controls.css'

export function LoginView() {
  const ctrl = useAuthFormController()

  return (
    <main className="hs">
      <section className="hs-story">
        <header>
          <h1>{PASTED_AUTH_TEXT.title}</h1>
          <p className="hs-about">{PASTED_AUTH_TEXT.description}</p>
        </header>
        <ScribeDemo busy={ctrl.submitting} />
        <ul className="hs-features">
          {PASTED_AUTH_TEXT.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>
      <section className="hs-panel">
        <PastedLoginPanel ctrl={ctrl} />
      </section>
    </main>
  )
}
