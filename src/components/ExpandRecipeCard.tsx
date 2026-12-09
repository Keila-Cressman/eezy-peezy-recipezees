import { ReturnIcon } from "../icons/ReturnIcon"
import { cn } from "../utils/cn"
import { recipes } from "../utils/recipes"
import {newRecipes} from "../utils/newRecipes"

export type expandedRecipeCardProps = {
  recipeSelectedName: { selectedName:string,isNewRecipe:boolean}
  onClose: () => void
  className?: string
}

export function ExpandRecipeCard({
  recipeSelectedName,
  onClose,
  className,
}: expandedRecipeCardProps) {
  const recipeList = recipeSelectedName.isNewRecipe ? newRecipes : recipes
  return (
    <div className="w-full">
      <div
        className={cn("w-full h-full bg-gray-50 divide-y-2 divide-blue-200")}
      >
        <div className={cn("flex items-center pb-5")}>
          <p className={cn("flex-auto text-6xl")}>{recipeSelectedName.selectedName}</p>
          <button
            type="button"
            onClick={() => {
              onClose()
            }}
            className={cn("flex items-center ml-auto")}
          >
            <ReturnIcon className={cn("cursor-pointer h-10")} />
          </button>
        </div>

        <div className={cn("flex flex-row gap-10 pt-5")}>
          <div className={cn("pb-10")}>
            {recipeList.map((recipe) => {
              if (
                recipe &&
                recipe.name === recipeSelectedName.selectedName &&
                recipe.ingredients
              ) {
                return (
                  <ul
                    key={recipe.name}
                    className={cn("text-left text-sm pl-4")}
                  >
                    {recipe.ingredients.map((ingredient, index) => (
                      <li key={index}>{ingredient}</li>
                    ))}
                  </ul>
                )
              }
              return null
            })}
          </div>

          <div>
            {recipeList.map((recipe) => {
              if (
                recipe &&
                recipe.name === recipeSelectedName.selectedName &&
                recipe.steps
              ) {
                return (
                  <ul
                    key={recipe.name}
                    className={cn("text-left text-base pl-4")}
                  >
                    {recipe.steps.map((step, index) => (
                      <li key={index}>
                        {index + 1}. {step}
                      </li>
                    ))}
                  </ul>
                )
              }
              return null
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
