import { useEffect, useRef, useState } from 'react'
import { Bike, Bot, Building2, ChevronRight, MessageCircle, Send, ShoppingBag, Store, X } from 'lucide-react'

type Product = {
  id: number
  name: string
  description: string
  price: number
  color: string
  icon: string
}

type ChatMessage = {
  id: number
  from: 'assistant' | 'user'
  text: string
}

type Props = {
  products: Product[]
  selectedCommune: string
  onOpenMap: () => void
  onOpenOrders: () => void
  onOpenAccount: () => void
  onStartPurchase: (product: Product) => void
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('fr-CI', { maximumFractionDigits: 0 }).format(price)

function ChatAssistant({
  products,
  selectedCommune,
  onOpenMap,
  onOpenOrders,
  onOpenAccount,
  onStartPurchase,
}: Props) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      from: 'assistant',
      text: 'Bonjour ! Je suis l’assistante Gaz House. Je peux vous orienter selon votre besoin.',
    },
  ])
  const [step, setStep] = useState<'welcome' | 'purchase-size' | 'purchase-product'>('welcome')
  const messageEnd = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messageEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const addAssistantMessage = (text: string) => {
    setMessages((current) => [...current, { id: Date.now(), from: 'assistant', text }])
  }

  const addUserMessage = (text: string) => {
    setMessages((current) => [...current, { id: Date.now(), from: 'user', text }])
  }

  const openRole = (role: 'client' | 'livreur' | 'vendeur') => {
    if (role === 'client') {
      addUserMessage('Je suis client')
      addAssistantMessage('Très bien. Souhaitez-vous passer une commande, suivre une commande ou trouver un point de vente ?')
      setStep('welcome')
      return
    }
    if (role === 'livreur') {
      addUserMessage('Je suis livreur')
      addAssistantMessage('Bienvenue dans l’espace livraison. Je peux vous orienter vers les missions disponibles, votre compte livreur ou le suivi des livraisons.')
      setStep('welcome')
      return
    }
    addUserMessage('Je représente un point de vente')
    addAssistantMessage('Bienvenue. Je peux vous présenter les informations nécessaires pour rejoindre le réseau de points de vente agréés ou mettre à jour votre établissement.')
    setStep('welcome')
  }

  const startPurchase = () => {
    addUserMessage('Je veux faire mon premier achat')
    addAssistantMessage('Commençons simplement. Quelle bouteille correspond le mieux à votre besoin ?')
    setStep('purchase-size')
  }

  const chooseProduct = (product: Product) => {
    addUserMessage(product.name)
    addAssistantMessage(
      `${product.name} · ${formatPrice(product.price)} F. Votre zone actuelle est « ${selectedCommune} ». Je peux ouvrir le formulaire de commande pour renseigner la marque, la quantité et vos coordonnées.`,
    )
    setStep('welcome')
    onStartPurchase(product)
  }

  const handleChoice = (choice: string) => {
    if (choice === 'client') {
      openRole('client')
    } else if (choice === 'livreur') {
      openRole('livreur')
    } else if (choice === 'vendeur') {
      openRole('vendeur')
    } else if (choice === 'purchase') {
      startPurchase()
    } else if (choice === 'track') {
      addUserMessage('Suivre une commande')
      addAssistantMessage('Je vous ouvre immédiatement l’espace de suivi de vos commandes.')
      setStep('welcome')
      onOpenOrders()
    } else if (choice === 'points') {
      addUserMessage('Trouver un point de vente')
      addAssistantMessage('Je vous ouvre la carte. Vous pourrez choisir une commune puis consulter les établissements disponibles.')
      setStep('welcome')
      onOpenMap()
    } else if (choice === 'account') {
      addUserMessage('Gérer mon compte')
      addAssistantMessage('Je vous ouvre votre profil pour vérifier vos coordonnées de livraison.')
      setStep('welcome')
      onOpenAccount()
    } else if (choice === 'livreur-missions') {
      addUserMessage('Voir les missions')
      addAssistantMessage('Pour accéder aux missions de livraison, votre compte livreur devra être vérifié. Les livraisons sont affectées selon la commune, la disponibilité et l’ordre reçu.')
    } else if (choice === 'vendeur-agree') {
      addUserMessage('Devenir un point de vente agréé')
      addAssistantMessage('Un établissement doit fournir ses informations légales, son adresse, ses marques disponibles et sa capacité de stock. Cette demande est ensuite soumise à validation.')
    }
  }

  const sendText = () => {
    const text = input.trim()
    if (!text) return
    addUserMessage(text)
    setInput('')

    const normalized = text.toLocaleLowerCase('fr')
    if (/livreur|livraison|mission|livrer/.test(normalized)) {
      addAssistantMessage('Vous pouvez être orienté vers les missions ou les commandes à livrer. Indiquez si vous êtes déjà livreur ou si vous souhaitez rejoindre l’équipe.')
    } else if (/point|vendeur|magasin|revendeur|ag[re]+/.test(normalized)) {
      addAssistantMessage('Je peux orienter un point de vente ou rechercher un établissement agréé. Que souhaitez-vous faire ?')
    } else if (/suivi|suivre|commande|statut/.test(normalized)) {
      addAssistantMessage('Je vous ouvre le suivi de vos commandes.')
      onOpenOrders()
    } else if (/acheter|achat|commander|bouteille|gaz/.test(normalized)) {
      startPurchase()
    } else if (/carte|commune|abidjan|près|proche/.test(normalized)) {
      addAssistantMessage('Je vous ouvre la carte pour choisir votre commune et trouver un point de vente.')
      onOpenMap()
    } else if (/compte|profil|adresse|coordonn/.test(normalized)) {
      addAssistantMessage('Je vous ouvre votre profil pour vérifier votre adresse, votre nom et votre téléphone.')
      onOpenAccount()
    } else {
      addAssistantMessage('Je peux vous aider à acheter une bouteille, suivre une commande, trouver un point de vente ou rejoindre Gaz House comme livreur ou établissement. Choisissez une option ci-dessous.')
    }
  }

  const getQuickChoices = () => {
    if (step === 'purchase-size') {
      return products.map((product) => ({
        label: `${product.icon} kg`,
        action: () => chooseProduct(product),
      }))
    }
    if (step === 'purchase-product') return []
    return [
      { label: 'Passer une commande', action: () => handleChoice('purchase') },
      { label: 'Suivre une commande', action: () => handleChoice('track') },
      { label: 'Trouver un point de vente', action: () => handleChoice('points') },
    ]
  }

  return (
    <>
      <button
        className={`chat-launcher ${open ? 'active' : ''}`}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? 'Fermer l’assistante Gaz House' : 'Ouvrir l’assistante Gaz House'}
        aria-expanded={open}
      >
        {open ? <X size={21} /> : <MessageCircle size={22} />}
        {!open && <span>Besoin d’aide ?</span>}
      </button>

      {open && (
        <section className="chat-panel" role="dialog" aria-label="Assistante Gaz House">
          <header className="chat-header">
            <div className="chat-avatar"><Bot size={20} /></div>
            <div>
              <strong>Assistante Gaz House</strong>
              <span><i /> Réceptionniste en ligne</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fermer"><X size={18} /></button>
          </header>

          <div className="chat-messages" aria-live="polite">
            {messages.map((message) => (
              <div className={`chat-message ${message.from}`} key={message.id}>
                {message.from === 'assistant' && <span className="chat-message-avatar"><Bot size={13} /></span>}
                <p>{message.text}</p>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="chat-role-grid">
                <button type="button" onClick={() => handleChoice('client')}>
                  <span><ShoppingBag size={18} /></span><strong>Client</strong><small>Achat ou suivi</small><ChevronRight size={15} />
                </button>
                <button type="button" onClick={() => handleChoice('livreur')}>
                  <span><Bike size={18} /></span><strong>Livreur</strong><small>Mission ou livraison</small><ChevronRight size={15} />
                </button>
                <button type="button" onClick={() => handleChoice('vendeur')}>
                  <span><Store size={18} /></span><strong>Point de vente</strong><small>Agrément ou stock</small><ChevronRight size={15} />
                </button>
              </div>
            )}

            {messages.length > 1 && (
              <div className="chat-choices">
                {getQuickChoices().map((choice) => (
                  <button type="button" key={choice.label} onClick={choice.action}>{choice.label}</button>
                ))}
                {step === 'welcome' && (
                  <>
                    <button type="button" onClick={() => handleChoice('livreur-missions')}><Bike size={14} /> Espace livreur</button>
                    <button type="button" onClick={() => handleChoice('vendeur-agree')}><Building2 size={14} /> Devenir partenaire</button>
                  </>
                )}
              </div>
            )}
            <div ref={messageEnd} />
          </div>

          <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); sendText() }}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Écrivez votre besoin…"
              aria-label="Votre message"
            />
            <button type="submit" disabled={!input.trim()} aria-label="Envoyer"><Send size={17} /></button>
          </form>
        </section>
      )}
    </>
  )
}

export default ChatAssistant
