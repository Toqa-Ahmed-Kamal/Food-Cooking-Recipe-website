import Link from "next/link";
import Navbar from "../components/Navbar";


export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      <Navbar />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
          <section className="bg-white rounded-3xl shadow-sm p-8 space-y-3">
            <h1 className="text-3xl font-bold">Help & Support</h1>
            <p className="text-gray-600">
              Welcome to Cookpal help center. Here you can learn how to use the
              website and find answers to common questions.
            </p>
          </section>

          <section className="bg-white rounded-3xl shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-semibold text-green-700">
              How to use Cookpal
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              <li>
                Browse recipes from the{" "}
                <Link href="/" className="text-green-600 underline">
                  Home page
                </Link>
                .
              </li>
              <li>Use the filters on the left to narrow down recipes.</li>
              <li>
                Click <span className="font-semibold">“Add to favorites”</span>{" "}
                on any recipe you like to save it.
              </li>
              <li>
                Open the{" "}
                <Link href="/favorites" className="text-green-600 underline">
                  Favorites
                </Link>{" "}
                page to see all recipes you saved.
              </li>
            </ol>
          </section>

          <section className="bg-white rounded-3xl shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-semibold text-green-700">FAQ</h2>

            <div className="space-y-3 text-sm text-gray-700">
              <div>
                <h3 className="font-semibold">
                  Can I really cook these recipes?
                </h3>
                <p>
                  Yes! All recipes come with ingredients and cooking
                  instructions so you can follow them step by step.
                </p>
              </div>

              <div>
                <h3 className="font-semibold">
                  Why are my favorites not saved on another device?
                </h3>
                <p>
                  Favorites are stored in your browser&apos;s local storage. If
                  you use another device or browser, you will not see the same
                  favorites.
                </p>
              </div>

              <div>
                <h3 className="font-semibold">
                  The page is not loading correctly, what can I do?
                </h3>
                <p>
                  Try refreshing the page, checking your internet connection, or
                  closing and reopening the browser. If the problem continues,
                  contact us.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-3xl shadow-sm p-6 space-y-3">
            <h2 className="text-xl font-semibold text-green-700">
              Contact support
            </h2>
            <p className="text-sm text-gray-700">
              If you still need help, you can reach us at:
            </p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>
                Email:{" "}
                <a
                  href="mailto:support@cookpal.com"
                  className="text-green-600 underline"
                >
                  support@cookpal.com
                </a>
              </li>
              <li>Working hours: 9:00 AM – 5:00 PM (Mon–Fri)</li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
