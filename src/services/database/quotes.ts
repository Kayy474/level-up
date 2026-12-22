import { quoteDb } from './db'

const starterQuotes = [
  { text: 'A journey of a thousand miles begins with a single step.', author: 'Lao Tzu' },
  { text: 'Well begun is half done.', author: 'Proverb' },
  { text: 'Sikit-sikit, lama-lama jadi bukit.', author: 'Malay proverb' },
  { text: 'Lost time is never found again.', author: 'Benjamin Franklin' },
  { text: 'Practice makes perfect.', author: 'Proverb' },
]

export function getTodaysQuote() {
  const date = new Date().toLocaleDateString('en-CA')

  return quoteDb.transaction('rw', quoteDb.quotes, quoteDb.dailyQuotes, async () => {
    if ((await quoteDb.quotes.count()) === 0) {
      await quoteDb.quotes.bulkAdd(
        starterQuotes.map((q) => ({ ...q, id: crypto.randomUUID() })),
      )
    }

    const saved = await quoteDb.dailyQuotes.get(date)
    if (saved) return quoteDb.quotes.get(saved.quoteId)

    const all = await quoteDb.quotes.toArray()
    const quote = all[Math.floor(Math.random() * all.length)]
    await quoteDb.dailyQuotes.add({ date, quoteId: quote.id })
    return quote
  })
}