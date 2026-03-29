// ExamplePrompts - Example prompt cards
import { motion } from "framer-motion";
import { examplePrompts } from "../utils/chatbotHelpers";

const ExamplePrompts = ({ onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="w-full max-w-2xl"
    >
      <p className="text-xs font-medium text-base-content/50 uppercase tracking-wider mb-4">
        Get started with an example below
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {examplePrompts.map((prompt, index) => {
          const Icon = prompt.icon;
          return (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => onSelect(prompt.text)}
              className="flex flex-col items-start p-4 bg-base-100 border border-base-300 rounded-xl hover:border-base-400 hover:shadow-sm transition-all text-left group"
            >
              <p className="text-sm text-base-content mb-4 leading-relaxed">
                {prompt.text}
              </p>
              <Icon className="w-5 h-5 text-base-content/30 group-hover:text-base-content/50 transition-colors mt-auto" />
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ExamplePrompts;
