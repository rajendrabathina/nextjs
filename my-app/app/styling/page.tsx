import styles from "./page.module.css";

export default function StylingDemo() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">CSS Styling Options in Next.js</h1>

      {/* Tailwind CSS */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">1. Tailwind CSS (Utility-First)</h2>
        <div className="bg-purple-100 p-6 rounded-lg border-2 border-purple-300">
          <p className="text-purple-800 font-medium mb-3">
            This uses Tailwind utility classes
          </p>
          <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition">
            Tailwind Button
          </button>
        </div>
      </div>

      {/* CSS Modules */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">2. CSS Modules (Scoped Styles)</h2>
        <div className={styles.container}>
          <p className={styles.title}>
            This uses CSS Modules (page.module.css)
          </p>
          <button className={styles.button}>
            CSS Module Button
          </button>
        </div>
      </div>

      {/* Global CSS */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">3. Global CSS (globals.css)</h2>
        <div className="bg-green-100 p-6 rounded-lg border-2 border-green-300">
          <p className="text-green-800 font-medium mb-3">
            Global styles are defined in app/globals.css
          </p>
          <p className="text-sm text-green-600">
            These styles apply to all pages
          </p>
        </div>
      </div>

      {/* Inline Styles */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">4. Inline Styles</h2>
        <div style={{ backgroundColor: '#fef3c7', padding: '1.5rem', borderRadius: '0.5rem', border: '2px solid #fbbf24' }}>
          <p style={{ color: '#92400e', fontWeight: 500, marginBottom: '0.75rem' }}>
            This uses inline React styles
          </p>
          <button style={{ backgroundColor: '#f59e0b', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}>
            Inline Style Button
          </button>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded border border-gray-300">
        <h3 className="font-semibold mb-2">Summary:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
          <li><strong>Tailwind:</strong> Already configured - utility classes</li>
          <li><strong>CSS Modules:</strong> Scoped styles with .module.css files</li>
          <li><strong>Global CSS:</strong> App-wide styles in globals.css</li>
          <li><strong>Inline:</strong> Style objects directly in JSX</li>
        </ul>
      </div>
    </div>
  );
}
