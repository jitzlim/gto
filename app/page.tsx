import { GTOTrainer } from "@/components/gto-trainer";

export default function HomePage() {
  return (
    <main className="gto-page-shell">
      <GTOTrainer
        variant="classic"
        glyphStyle="mono"
        panelTone="light"
        accent="#d9583a"
        cardAnim="flip"
        defaultDifficulty="flop"
      />
    </main>
  );
}
