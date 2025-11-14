import Link from "next/link";

async function getRecipe(id) {
  const res = await fetch(`https://dummyjson.com/recipes/${id}`);
  if (!res.ok) {
    throw new Error("Recipe not found");
  }
  return res.json();
}

export default async function RecipeDetailsPage({ params }) {
  const recipe = await getRecipe(params.id);
  const totalMinutes =
    (recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center text-white font-bold">
              C
            </div>
            <div className="leading-tight">
              <div className="font-bold text-lg">Cookpal</div>
              <div className="text-[11px] text-gray-500 -mt-1">
                All recipes right now
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex gap-4 text-sm text-gray-600">
              <Link href="/" className="hover:text-green-600">
                Home
              </Link>
              <Link href="/explore" className="hover:text-green-600">
                Explore
              </Link>
              <Link href="/help" className="hover:text-green-600">
                Help
              </Link>
              <Link href="/favorites" className="hover:text-green-600">
                Favorites
              </Link>
            </div>

            <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold">
              U
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl font-bold">{recipe.name}</h1>
            <span className="text-sm text-gray-600">
              ⭐ {recipe.rating} ({recipe.reviewCount} reviews)
            </span>
          </div>

          <div className="grid md:grid-cols-[2fr,1.5fr] gap-6">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="bg-white rounded-3xl shadow-sm p-5 space-y-3 text-sm text-gray-700">
              <div>
                <span className="font-semibold">Cuisine:</span>{" "}
                {recipe.cuisine}
              </div>
              <div>
                <span className="font-semibold">Servings:</span>{" "}
                {recipe.servings}
              </div>
              <div>
                <span className="font-semibold">Time:</span>{" "}
                {totalMinutes} minutes
              </div>
              <div>
                <span className="font-semibold">Difficulty:</span>{" "}
                {recipe.difficulty}
              </div>
              <div>
                <span className="font-semibold">Meal type:</span>{" "}
                {Array.isArray(recipe.mealType)
                  ? recipe.mealType.join(", ")
                  : ""}
              </div>
              <div>
                <span className="font-semibold">Calories per serving:</span>{" "}
                {recipe.caloriesPerServing}
              </div>
            </div>
          </div>

          <section className="bg-white rounded-3xl shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-semibold text-green-700">
              Ingredients
            </h2>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {Array.isArray(recipe.ingredients) &&
                recipe.ingredients.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
            </ul>
          </section>

          <section className="bg-white rounded-3xl shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-semibold text-green-700">
              Instructions
            </h2>
            <ol className="list-decimal list-inside text-sm text-gray-700 space-y-2">
              {Array.isArray(recipe.instructions) &&
                recipe.instructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
            </ol>
          </section>

          <div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-sm text-green-700 hover:underline"
            >
              ← Back to explore
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
