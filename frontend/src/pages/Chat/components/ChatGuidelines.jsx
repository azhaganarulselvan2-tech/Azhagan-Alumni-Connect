// ChatGuidelines - Chat rules and guidelines
import { Sparkles } from "lucide-react";

const ChatGuidelines = () => {
  const guidelines = [
    { text: "Be respectful and supportive", positive: true },
    { text: "Share knowledge and experiences", positive: true },
    { text: "Help fellow alumni", positive: true },
    { text: "No spam or self-promotion", positive: false },
  ];

  return (
    <div className="bg-base-100 rounded-2xl shadow-sm p-4">
      <h3 className="font-semibold text-base-content mb-3 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-warning" />
        Guidelines
      </h3>
      <ul className="text-xs text-base-content/60 space-y-2">
        {guidelines.map((item, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className={item.positive ? "text-success" : "text-error"}>
              {item.positive ? "✓" : "✗"}
            </span>
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatGuidelines;
