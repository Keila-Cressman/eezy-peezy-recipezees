import { useState } from "react"
import { useMobileSize } from "../hooks/useMobileSize"
import { cn } from "../utils/cn"
import { newRecipes } from "../utils/newRecipes"
import RecipeCard from "./RecipeCard"

export function FutureRecipeIdeas() {
  const fullRecipes = newRecipes
  const isMobile = useMobileSize()
  const [hidePageText, setHidePageText] = useState(false)
  return (
    <div className={cn("grid grid-cols-1 w-full overflow-y-auto")}>
      <div
        className={cn(
          !isMobile && "grid grid-cols-2",
          isMobile && "grid grid-rows-2 divide-y-2 divide-blue-300",
          hidePageText && "flex divide-y-0",
        )}
      >
        {fullRecipes.map((fullRecipe) => (
          <RecipeCard
            currRecipe={[
              {
                image: fullRecipe.image,
                name: fullRecipe.name,
              },
            ]}
            searchFor="Future Recipe Ideas"
            recipeExpanded={(open: boolean) => {
              setHidePageText(open)
            }}
          />
        ))}
      </div>
    </div>
  )
}
