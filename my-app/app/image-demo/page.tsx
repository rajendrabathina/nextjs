import Image from "next/image";
// https://placehold.co/200x300
export default function ImageDemo() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Image Optimization Demo</h1>
      
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-3">Local Image (Static)</h2>
          <p className="mb-4 text-gray-600">
            Using Next.js Image component for automatic optimization
          </p>
          <div className="bg-gray-100 p-4 rounded">
            <Image
              src="https://placehold.co/600x400/orange/white"
              width={200}
              height={200}
              alt="Next.js Logo"
              className="dark:invert"
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3">External Image</h2>
          <p className="mb-4 text-gray-600">
            External images need to be configured in next.config.mjs
          </p>
          <div className="bg-gray-100 p-4 rounded">
            <Image
              src="https://picsum.photos/200/300"
              width={300}
              height={200}
              alt="Placeholder"
              unoptimized
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3">Responsive Image</h2>
          <div className="bg-gray-100 p-4 rounded">
            <Image
              src="https://placehold.co/200x300"
              width={150}
              height={150}
              alt="Vercel Logo"
              className="dark:invert"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
