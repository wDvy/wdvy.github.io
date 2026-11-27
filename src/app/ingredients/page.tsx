import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';

// Unlisted page: not linked from the nav/footer and hidden from search engines.
export const metadata: Metadata = {
  title: 'Ingredients - Magical Midwinter',
  description: 'Ingredient information for Magical Midwinter products.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function IngredientsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[var(--color-parchment)] flex flex-col">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-16 flex-1 w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50">
          Ingredients
        </h1>

        {/* For school salts:
Epsom salt
Fine sea salt
Baking soda
Cosmetic grade mica
Fragrance oil

For herbal salts:
Same as above
Botanicals  */}

        <ul className="list-disc list-inside mt-4 text-zinc-600 dark:text-zinc-400">
          {' '}
          <strong>School Salts:</strong>
          <li>Epsom salt</li>
          <li>Fine sea salt</li>
          <li>Baking soda</li>
          <li>Cosmetic grade mica</li>
          <li>Fragrance oil</li>
        </ul>
        <ul className="list-disc list-inside mt-4 text-zinc-600 dark:text-zinc-400">
          {' '}
          <strong>Herbal Salts:</strong>
          <li>Epsom salt</li>
          <li>Fine sea salt</li>
          <li>Baking soda</li>
          <li>Cosmetic grade mica</li>
          <li>Fragrance oil</li>
          <li>Botanicals</li>
        </ul>

        <div className="mt-8 space-y-8 text-zinc-600 dark:text-zinc-400">
          {/* Product ingredient information goes here. */}
        </div>
      </main>
    </div>
  );
}
