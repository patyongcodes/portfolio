import { PATRICK_INFO, COMMON_FAQS } from '../data/knowledgeBase';

function getLocalKnowledgeReply(userMessage) {
  const q = userMessage.toLowerCase();

  if (/^(hi|hello|hey|yo|good\s*(morning|afternoon|evening)|sup)\b/.test(q)) {
    return "Hello! I'm Patrick — thanks for visiting my portfolio. Ask me about my AI/ML engineering work, projects, tech stack, or availability!";
  }

  if (/\b(thank|thanks|ty|appreciate)\b/.test(q)) {
    return "You're very welcome! Let me know if you'd like to explore any of my projects or discuss working together.";
  }

  if (/\b(bye|goodbye|see ya|cya)\b/.test(q)) {
    return 'Thanks for stopping by my portfolio! Feel free to reach out anytime.';
  }

  if (/\b(stack|tech|skill|language|framework|tool|python|react|flutter|pytorch|ai|ml)\b/.test(q)) {
    return 'I build full-stack and AI/ML products using Python, PyTorch, Scikit-Learn, LLM APIs, React, Flutter, Node.js, and PostgreSQL/Supabase.';
  }

  if (/\b(project|built|work|portfolio|learnshift|sentry|notiq|smartfit|sagip)\b/.test(q)) {
    return 'My featured projects include LearnShift (an offline-first doomscroll-to-micro-lesson mobile & web platform), the bilingual LearnShift Website, and SENTRY (an AI campus gate-access & parking system with 7,596+ passing tests), alongside Notiq, SmartFit, and SAGIP-KAPITAL AI.';
  }

  if (/\b(available|hire|hiring|freelance|full-time|job|open|collaborat)\b/.test(q)) {
    return `Yes, I'm actively available for full-time software or AI/ML engineering roles and freelance projects! Reach me anytime at ${PATRICK_INFO.email}.`;
  }

  if (/\b(service|offer|do you build|what do you do|design)\b/.test(q)) {
    return 'I offer AI/ML Systems, Backend Engineering, UI/UX Design, Web Development, and Mobile App Development — click "Request a Quote" in the Services section to get started!';
  }

  if (/\b(degree|study|studied|school|university|college|educat|graduat|bsu|batangas)\b/.test(q)) {
    return `I earned my ${PATRICK_INFO.degree} from ${PATRICK_INFO.education}.`;
  }

  if (/\b(where|location|based|country|timezone|time zone|philippines)\b/.test(q)) {
    return `I'm based in ${PATRICK_INFO.location}, and I collaborate smoothly across international time zones.`;
  }

  if (/\b(rate|price|pricing|cost|budget|quote|how much)\b/.test(q)) {
    return `Pricing depends on your project's scope and timeline — email me at ${PATRICK_INFO.email} or click "Request Quote" in the Services section!`;
  }

  if (/\b(how long|timeline|duration|weeks)\b/.test(q)) {
    return COMMON_FAQS[4].answer;
  }

  if (/\b(resume|cv)\b/.test(q)) {
    return 'You can view or download my latest resume directly in the Contact section at the bottom of the page.';
  }

  if (/\b(email|phone|contact|reach|call|linkedin|github)\b/.test(q)) {
    return `You can email me at ${PATRICK_INFO.email}, call ${PATRICK_INFO.phone}, or connect with me on GitHub (@patyongcodes) and LinkedIn.`;
  }

  return `I'm a Software Developer & AI/ML Engineer focused on web, mobile, and intelligent systems. Ask about my projects, stack, or services, or email me at ${PATRICK_INFO.email}!`;
}

export async function sendMessageToPatrick(userMessage, chatHistory = []) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userMessage,
        history: chatHistory,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data?.reply) {
        return data.reply;
      }
    }
  } catch {
    // Fall back to curated local knowledge responder when offline or static-hosted
  }

  return getLocalKnowledgeReply(userMessage);
}
