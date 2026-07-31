import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircleMore, Send, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { menuItems } from '@/data/menu';
import { motionTokens, restaurantConfig } from '@/config/restaurant';
import { useUiState } from '@/state/ui';
import { buildWhatsAppUrl } from '@/utils/maps';

type ChatMessage = {
  id: string;
  role: 'assistant' | 'user';
  text: string;
};

const visibleRoutes = ['/', '/menu', '/delivery', '/contact'];

function createAssistantReply(input: string) {
  const value = input.toLowerCase();

  if (value.includes('delivery') || value.includes('zone')) {
    return `Delivery currently covers ${restaurantConfig.deliveryZones.map((zone) => zone.city).join(' and ')}.`;
  }

  if (value.includes('hour') || value.includes('open')) {
    return `We keep branch hours in config so they stay accurate. Use the branch card on Contact or Delivery for the current schedule.`;
  }

  if (value.includes('spicy') || value.includes('recommend')) {
    return `Try ${menuItems.find((item) => item.spiceLevel === 3)?.name ?? menuItems[0]?.name ?? 'our featured dishes'}.`;
  }

  return 'I can help with popular dishes, delivery zones, and branch details. Use a quick reply or send your request on WhatsApp.';
}

export function WhatsAppAssistant() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const { cartDrawerOpen, mobileMenuOpen, itemDetail } = useUiState();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'assistant-hello',
      role: 'assistant',
      text: 'Hi. I am the Elegance ordering assistant UI. The backend is mocked, but I can help you draft a WhatsApp order.',
    },
  ]);

  const currentDishMessage = itemDetail ? `Hi, I'd like to order ${itemDetail.name}.` : 'Hi, I would like to place an order with Elegance.';
  const quickReplies = useMemo(
    () => [
      {
        label: 'Popular dishes',
        message: 'What are your popular dishes?',
      },
      {
        label: 'Delivery zones',
        message: 'Which areas do you deliver to?',
      },
      {
        label: itemDetail ? `Ask about ${itemDetail.name}` : 'Ask about current menu',
        message: currentDishMessage,
      },
    ],
    [currentDishMessage, itemDetail],
  );

  useEffect(() => {
    if (!visibleRoutes.includes(location.pathname)) {
      setOpen(false);
    }
  }, [location.pathname]);

  if (!visibleRoutes.includes(location.pathname) || mobileMenuOpen || cartDrawerOpen) {
    return null;
  }

  const pushMessage = (text: string) => {
    setMessages((current) => [
      ...current,
      { id: `user-${current.length}`, role: 'user', text },
      { id: `assistant-${current.length}`, role: 'assistant', text: createAssistantReply(text) },
    ]);
  };

  const currentMessage = draft.trim() || currentDishMessage;
  const whatsappUrl = buildWhatsAppUrl(restaurantConfig.whatsapp, currentMessage);

  return (
    <div className="whatsapp-assistant">
      <AnimatePresence>
        {open ? (
          <motion.section
            className="whatsapp-assistant__panel card"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: reduceMotion ? 0 : motionTokens.durationBase, ease: motionTokens.easeOut }}
            aria-label="WhatsApp ordering assistant"
          >
            <div className="whatsapp-assistant__top">
              <div>
                <p className="eyebrow">WhatsApp assistant</p>
                <strong>UI complete, backend mocked</strong>
              </div>
              <button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close WhatsApp assistant">
                <X size={18} />
              </button>
            </div>
            <div className="whatsapp-assistant__chat" aria-live="polite">
              {messages.map((message) => (
                <div key={message.id} className={`whatsapp-assistant__bubble whatsapp-assistant__bubble--${message.role}`}>
                  {message.text}
                </div>
              ))}
            </div>
            <div className="whatsapp-assistant__quick">
              {quickReplies.map((reply) => (
                <button key={reply.label} type="button" className="pill whatsapp-assistant__quick-btn" onClick={() => pushMessage(reply.message)}>
                  {reply.label}
                </button>
              ))}
            </div>
            <label className="field">
              <span className="visually-hidden">Message draft</span>
              <textarea
                rows={3}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type a message or use a quick reply"
              />
            </label>
            <div className="cluster">
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircleMore size={16} />
                Continue on WhatsApp
              </a>
              <button
                className="button button-secondary"
                type="button"
                onClick={() => {
                  pushMessage(currentMessage);
                  setDraft('');
                }}
              >
                <Send size={16} />
                Add to chat
              </button>
            </div>
            <p className="muted whatsapp-assistant__note">
              This is a lightweight ordering shell. No live agent or automated backend is connected in this build.
            </p>
          </motion.section>
        ) : null}
      </AnimatePresence>
      <button
        className="whatsapp-assistant__launcher"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Open WhatsApp ordering assistant"
      >
        <MessageCircleMore size={20} />
      </button>
    </div>
  );
}
