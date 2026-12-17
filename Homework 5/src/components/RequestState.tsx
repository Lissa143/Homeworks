interface RequestStateProps {
  type: 'loading' | 'error'
}

export default function RequestState({ type }: RequestStateProps) {
  if (type === 'loading') {
    return (
      <p role="status" className="rounded-lg bg-white p-6 text-center text-slate-600 shadow-sm">
        Загрузка товаров…
      </p>
    )
  }

  return (
    <p role="alert" className="rounded-lg bg-red-50 p-6 text-center text-red-700 shadow-sm">
      Не удалось загрузить товары
    </p>
  )
}