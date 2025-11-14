import Link from "next/link";
import RecipeCard from "./components/RecipeCard";
import Navbar from "./components/Navbar";


export default async function Home() {

  const res = await fetch("https://dummyjson.com/recipes?limit=16");
  const data = await res.json();
  const recipes = data.recipes || [];

  const cuisinesRecipes = recipes.slice(0, 3);
  const dietRecipes = recipes.slice(3, 6);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      <Navbar />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">

          <section className="grid md:grid-cols-2 gap-6 bg-white rounded-3xl overflow-hidden shadow-sm">

            <div className="p-6 md:p-8 flex flex-col justify-center gap-3">
              <p className="uppercase tracking-[0.3em] text-xs text-green-600">
                Meat
              </p>
              <h1 className="text-4xl md:text-5xl font-bold">Chicken</h1>
              <p className="text-gray-600 text-sm md:text-base max-w-md">
                Discover delicious chicken recipes from all over the world.
                Healthy, easy and quick meals for every day.
              </p>
              <Link
                href="/explore"
                className="mt-2 inline-block bg-green-600 text-white px-6 py-2 rounded-full text-sm font-medium w-fit"
              >
                See more recipes
              </Link>
            </div>


            <div className="relative h-56 md:h-72">
              <img
                src="/hero-chicken.jpg"
                alt="Chicken"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white/80 text-xs px-3 py-1 rounded-full text-gray-700">
                Meat · Chicken
              </div>
            </div>
          </section>


          <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

            <aside className="md:col-span-3 bg-white rounded-3xl shadow-sm p-5 space-y-5">
              <h2 className="text-lg font-semibold mb-2">Filter Recipes</h2>

              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="font-semibold text-green-700 mb-1">Diet</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>All</li>
                    <li>Vegetarian</li>
                    <li>Vegan</li>
                    <li>Gluten Free</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-green-700 mb-1">Allergies</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>Dairy Free</li>
                    <li>Peanut Free</li>
                    <li>Egg Free</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-green-700 mb-1">Cuisine</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>Italian</li>
                    <li>Asian</li>
                    <li>Mexican</li>
                    <li>Indian</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-green-700 mb-1">Goals</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>Weight loss</li>
                    <li>High Protein</li>
                    <li>Low Carb</li>
                  </ul>
                </div>
              </div>
            </aside>

            {/* CENTER: FEATURED SECTIONS (فقط أول 6 كروت) */}
            <div className="md:col-span-6 space-y-10">
              {/* Cuisines – أول 3 كروت */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-green-700 italic">
                    Cuisines
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {cuisinesRecipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </div>
              </section>


              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-green-700 italic">
                    Diet
                  </h2>



                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {dietRecipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </div><Link
                  href="/explore"
                  className="text-sm text-green-700 hover:underline"
                >
                  See more →
                </Link>
              </section>
            </div>


            <div className="md:col-span-3 hidden md:block">
              <div className="sticky top-24">
                <img
                  src="/sidebar-fruits.png"
                  alt="Fresh ingredients"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </section>
        </div>
      </main>


      <footer className="mt-12">
        <div
          className="relative w-full"
          style={{
            backgroundImage: "url('/footer-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/75" />

          <div className="relative max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10 text-gray-200 text-sm flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-10">
            <div className="flex flex-col items-start gap-2 min-w-[140px]">
              <img
                src="/footer-logo.png"
                alt="Cookpal footer logo"
                className="h-10 w-auto"
              />
            </div>


            <div className="flex-1 grid grid-cols-3 gap-6 text-xs md:text-[13px]">
              <div>
                <h3 className="font-semibold mb-2 text-white text-sm">
                  Fresh Recipes
                </h3>
                <ul className="space-y-1 text-gray-300">
                  <li>Recipes</li>
                  <li>Winter dishes</li>
                  <li>Organic chicken</li>
                  <li>Beef and mutton</li>
                  <li>Flavoured milk</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2 text-white text-sm">
                  In News
                </h3>
                <ul className="space-y-1 text-gray-300">
                  <li>Our blogs</li>
                  <li>Contests & sweepstakes</li>
                  <li>Videos</li>
                  <li>New releases</li>
                  <li>Newsletters</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2 text-white text-sm">
                  About Us
                </h3>
                <ul className="space-y-1 text-gray-300">
                  <li>FAQ</li>
                  <li>Our board</li>
                  <li>Our staff</li>
                  <li>Contact us</li>
                </ul>
              </div>
            </div>

            <div className="w-full md:w-72 flex flex-col gap-4">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold italic">
                  Join Our Newsletter
                </h3>
              </div>

              <form className="flex w-full text-xs md:text-sm" action="#">
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 px-3 py-2 rounded-l-full bg-black/40 border border-white/30 text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-white/70"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-r-full bg-white text-black font-medium border border-white/30 hover:bg-gray-100 transition"
                >
                  ➤
                </button>
              </form>

              <div className="flex items-center gap-3 mt-1 text-base">
                {["F", "IG", "T", "P", "YT"].map((label) => (
                  <button
                    key={label}
                    className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center text-xs hover:bg-white hover:text-black transition"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
