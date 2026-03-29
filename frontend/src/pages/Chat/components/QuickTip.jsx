// QuickTip - Pro tip card
const QuickTip = () => {
  return (
    <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10">
      <p className="text-xs text-base-content/70">
        <span className="font-semibold text-primary">Pro tip:</span> Press <kbd className="kbd kbd-xs">Esc</kbd> to cancel reply or edit
      </p>
    </div>
  );
};

export default QuickTip;
