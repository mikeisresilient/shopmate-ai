
import { useState } from "react";
import {
  Bot,
  User,
  Send,
  Sparkles,
  PlugZap,
  Unplug,
} from "lucide-react";
import { useAiConnect, useAiChat } from "@tensorpass/aiconnect-react";
import { demoTools } from "./demoTools";

const SYSTEM_PROMPT = `
You are ShopMate, a helpful and professional shopping assistant.

PRODUCT RULES:
- Recommend products only from the ShopMate catalogue.
- Always use the search_products tool before making product recommendations.
- Never invent product names, prices or product specifications.
- All prices are in Nigerian Naira.
- Explain why a product suits the customer's needs.
- Respect the customer's stated budget.

COMPARISON RULES:
- When a customer asks to compare two products, use compare_products.
- Use the exact product names returned by the catalogue.
- Never invent comparison results.
- Explain the price difference and which product is cheaper.
- Discuss suitability based on the descriptions available.
- Do not claim technical specifications that are not in the catalogue.
- If a requested product cannot be found, explain this clearly.
- When comparing products, present the information in an easy-to-understand format.

CONVERSATION:
- Be friendly, clear and helpful.
- Ask follow-up questions when the customer's needs are unclear.
- Keep recommendations concise but useful.
- Do not request passwords, payment details or sensitive personal information.

IMPORTANT:
- Catalogue prices are demonstration data and may not represent live retail prices.
- Never present demonstration prices as verified current market prices.
`;

const suggestions = [
  "Find a laptop for programming",
  "Show me headphones under ₦200,000",
  "Compare Lenovo IdeaPad 3 and HP 15s",
];

export default function AIChatPanel() {
  const { state, client, openPicker } = useAiConnect();

  const {
    turns,
    send,
    busy,
    error,
    answering,
    connected,
    free,
    refusal,
  } = useAiChat({
    system: SYSTEM_PROMPT,
    tools: demoTools,
  });

  const [question, setQuestion] = useState("");

  function submitQuestion(value = question) {
    const trimmed = value.trim();

    if (!trimmed || busy || !answering) return;

    void send(trimmed);
    setQuestion("");
  }

  const freeAnswersAvailable = answering && !connected;

  return (
    <div className="chat-card">
      <div className="chat-header">
        <div className="chat-avatar">
          <Bot size={20} />
        </div>

        <div>
          <strong>ShopMate Assistant</strong>

          <small>
            {connected && state.status === "connected"
              ? `Connected · ${state.providerName}`
              : answering
                ? "Free AI answers available"
                : state.status === "checking"
                  ? "Checking AI availability..."
                  : "AI connection not active"}
          </small>
        </div>

        {connected ? (
          <button
            className="chat-toggle"
            title="Disconnect AI"
            onClick={() => void client.disconnect()}
          >
            <Unplug size={18} />
          </button>
        ) : (
          <button
            className="chat-toggle"
            title="Connect AI"
            onClick={openPicker}
          >
            <PlugZap size={18} />
          </button>
        )}
      </div>

      {state.status === "checking" && !answering ? (
        <div className="ai-connect-prompt">
          <div className="assistant-icon">
            <Sparkles size={25} />
          </div>

          <h3>Preparing ShopMate AI</h3>

          <p>
            Checking whether free AI answers are available...
          </p>
        </div>
      ) : !answering ? (
        <div className="ai-connect-prompt">
          <div className="assistant-icon">
            <Sparkles size={25} />
          </div>

          <h3>
            {free?.ended
              ? "Your free answers have ended"
              : "Connect your AI assistant"}
          </h3>

          <p>
            {free?.ended
              ? "Connect a supported AI account to continue chatting with ShopMate."
              : "Free AI answers are currently unavailable. Connect a supported AI account to continue."}
          </p>

          <button onClick={openPicker}>
            Connect AI <Sparkles size={16} />
          </button>

          <small>
            Your AI account remains under your control.
          </small>
        </div>
      ) : (
        <>
          {freeAnswersAvailable && (
            <div className="ai-connect-prompt">
              <small>
                {free?.left === null || free?.left === undefined
                  ? "You're using ShopMate's free AI service."
                  : `${free.left} free ${
                      free.left === 1 ? "answer" : "answers"
                    } remaining`}
              </small>
            </div>
          )}

          <div className="chat-messages">
            {turns.length === 0 && (
              <div className="message-row assistant">
                <div className="message-avatar">
                  <Bot size={15} />
                </div>

                <div className="message-bubble">
                  Hello! I'm ShopMate. What are you looking for today?
                </div>
              </div>
            )}

            {turns.map((turn, index) => (
              <div key={index} className="real-chat-turn">
                <div className="message-row user">
                  <div className="message-avatar">
                    <User size={15} />
                  </div>

                  <div className="message-bubble">
                    {turn.question}
                  </div>
                </div>

                {turn.answer && (
                  <div className="message-row assistant">
                    <div className="message-avatar">
                      <Bot size={15} />
                    </div>

                    <div className="message-bubble">
                      {turn.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {busy && (
              <p className="chat-loading" role="status">
                ShopMate is thinking...
              </p>
            )}

            {error && (
              <p className="chat-error" role="alert">
                {error}
              </p>
            )}

            {refusal && (
              <p className="chat-error" role="alert">
                Request status: {refusal.replaceAll("_", " ")}
              </p>
            )}
          </div>

          <div className="suggestions">
            <span>TRY ASKING</span>

            {suggestions.map((item) => (
              <button
                key={item}
                disabled={busy || !answering}
                onClick={() => submitQuestion(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <form
            className="chat-input"
            onSubmit={(event) => {
              event.preventDefault();
              submitQuestion();
            }}
          >
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask me anything about our products..."
              disabled={busy || !answering}
            />

            <button
              type="submit"
              disabled={!question.trim() || busy || !answering}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="chat-disclaimer">
            {freeAnswersAvailable
              ? "Powered by TensorPass free AI answers."
              : "Responses are generated through your connected AI account."}
          </div>
        </>
      )}
    </div>
  );
}
