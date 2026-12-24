import aideBubble from '../../../assets/aide-bubble.svg'
import aideFab from '../../../assets/aide-fab.svg'
import { CHAT_TEXT } from '../../../constants'
import { useAideBubbleController } from '../controller/useAideController'

export function AideAssistant() {
  const { showBubble, toggleBubble, openBubble } = useAideBubbleController()

  return (
    <div
      className="pointer-events-none fixed right-[58.5px] bottom-[42px] z-40 h-[134px] w-[305.5px]"
      data-name="Aide Assistant"
    >
      <div
        className={`aide-bubble-transition absolute top-0 left-0 h-[58px] w-[275px] transition-opacity duration-300 ease-out ${
          showBubble ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden={!showBubble}
      >
        <div className="relative h-[58px] w-[275px]">
          <img
            src={aideBubble}
            alt=""
            width={276}
            height={59}
            className="absolute top-[-0.5px] left-[-0.5px] block max-w-none"
          />
          <p className="absolute top-[10px] left-[135px] m-0 -translate-x-1/2 whitespace-nowrap text-center font-albert text-[14px] leading-normal font-semibold text-white">
            {CHAT_TEXT.aideGreeting}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleBubble}
        onMouseEnter={openBubble}
        className="pointer-events-auto absolute top-[68px] left-[239.5px] size-[70px] cursor-pointer border-0 bg-transparent p-0 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        aria-label={CHAT_TEXT.aideOpenAria}
      >
        <img src={aideFab} alt="" width={70} height={70} className="block max-w-none" />
      </button>
    </div>
  )
}
