import { useState, type FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = value.trim()

    if (trimmed.length === 0) {
      setError('Введите название товара')
      return
    }

    if (trimmed.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex-1">
        <label htmlFor="search-input" className="sr-only">
          Поиск товара
        </label>
        <input
          id="search-input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Например, наушники"
          className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus-visible:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
        />
        {error && (
          <p role="alert" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="rounded-lg bg-slate-900 px-5 py-2 font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
      >
        Найти
      </button>
    </form>
  )
}