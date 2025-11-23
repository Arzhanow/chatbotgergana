import { useEffect, useRef } from 'react'
import '@n8n/chat/style.css'
import { createChat } from '@n8n/chat'

const WEBHOOK_REMOTE =
  'https://n8n.srv928870.hstgr.cloud/webhook/5e442826-4547-4647-8d24-1641210f2a8e/chat'

function ChatBox() {
  const chatHostRef = useRef(null)
  const chatAppRef = useRef(null)
  const webhookUrl =
    import.meta.env.VITE_WEBHOOK_URL ||
    (import.meta.env.DEV ? '/chat-proxy' : WEBHOOK_REMOTE)

  useEffect(() => {
    if (!chatHostRef.current) return undefined

    // Mount the n8n chat widget into the dedicated container.
    chatAppRef.current = createChat({
      webhookUrl,
      webhookConfig: {
        method: 'POST',
      },
      target: chatHostRef.current,
      mode: 'fullscreen',
      showWelcomeScreen: false,
      loadPreviousSession: false,
      i18n: {
        en: {
          title: 'Smartverse Асистент',
          subtitle: 'Пиши ми като в чат и ще ти върна отговор веднага.',
          footer: 'Smartverse · жив разговор с AI',
          getStarted: 'Започни разговор',
          inputPlaceholder: 'Какво можем да направим за теб?',
          closeButtonTooltip: 'Затвори чата',
        },
      },
      initialMessages: [
        'Здравей! Аз съм асистентът на Smartverse.',
        'Разкажи ми какво търсиш – информация, идеи или помощ – и ще отговоря в реално време.',
      ],
    })

    return () => {
      chatAppRef.current?.unmount?.()
      chatHostRef.current?.replaceChildren()
      chatAppRef.current = null
    }
  }, [])

  return (
    <>
      <header className="header">
        <h1>Говори с Smartverse</h1>
      </header>

      <div className="chat-card" role="region" aria-label="Smartverse chatbot">
        <div className="chat-frame" id="n8n-chat" ref={chatHostRef} />
      </div>
    </>
  )
}

export default ChatBox
