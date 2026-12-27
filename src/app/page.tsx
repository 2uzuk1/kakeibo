export default function Home() {
  return (
    <main className="flex justify-center p-4">
      <div className="flex flex-col border rounded-2xl gap-2 p-4 border-border bg-card w-full max-w-2xl text-center">
        <h1 className="text-primary text-2xl font-bold">Olá, Kakeibo</h1>
        <p className="text-muted-foreground">Seu controle de gastos</p>
        <button
          type="button"
          className="rounded-lg bg-primary px-4 py-3 text-primary-foreground"
        >
          Salvar
        </button>
      </div>
    </main>
  );
}
