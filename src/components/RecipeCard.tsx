import { useEffect, useState } from "react"
import { useMobileSize } from "../hooks/useMobileSize"
import { cn } from "../utils/cn"
import { ExpandRecipeCard } from "./ExpandRecipeCard"
import Gallery from "./Gallery"
import { useWakeLockAPI } from "../hooks/useWakeLockAPI"
import { ExpandRecipeCardMobile } from "./ExpandRecipeCardMobile"
import { newRecipes } from "../utils/newRecipes"

export type Recipe = {
  image: string
  name: string
}[]

export type RecipeCardProps = {
  searchFor?: string
  currRecipe: Recipe
  recipeExpanded?: (hide: boolean) => void
  closeRecipeCard?: boolean
  expandForMobile?: (open: boolean) => void
  className?: { recipeCard?: string; expandedCard?: string }
}

export default function RecipeCard({
  searchFor,
  currRecipe,
  recipeExpanded,
  closeRecipeCard,
  expandForMobile,
  className,
}: RecipeCardProps) {
  const isMobile = useMobileSize()
  const [openRecipeCard, setOpenRecipeCard] = useState(false)
  const [selectRecipe, setSelectRecipe] = useState("")
  const [fromNewRecipes, setFromNewRecipes] = useState(false)
  const lowerCase = (str: string): string => {
    return str.toLowerCase()
  }
  const wakeLock = useWakeLockAPI()
  const fullRecipes = newRecipes

  useEffect(() => {
    if (!closeRecipeCard) {
      setOpenRecipeCard(false)
    }
  }, [closeRecipeCard])

  useEffect(() => {
    if (!openRecipeCard) {
      return
    }
    wakeLock?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openRecipeCard])

  function searchBarInput(): Recipe {
    if (searchFor && searchFor !== "") {
      return currRecipe.filter((recipe) =>
        lowerCase(recipe.name).includes(lowerCase(searchFor))
      )
    }
    return currRecipe
  }
  
  return (
    <div
      className={cn(
        className?.recipeCard,
        isMobile && "text-base font-semibold",
        searchFor === "Random Dish Selector" &&
          isMobile &&
          "text-2xl font-semibold"
      )}
    >
      {!openRecipeCard && searchFor !== "Random Dish Selector" && searchFor !== "Future Recipe Ideas" && (
        <div
          className={cn(
            "grid grid-cols-2 gap-2 w-full overflow-auto",
            isMobile && "flex flex-1 flex-col gap-2"
          )}
        >
          {searchBarInput().map((recipe) => (
            <button
              key={recipe.name}
              type="button"
              onClick={() => {
                setOpenRecipeCard(!openRecipeCard)
                setSelectRecipe(recipe.name)
                if (recipeExpanded) {
                  recipeExpanded(true)
                }
              }}
              className={cn("bg-blue-100 rounded-xl w-full p-2")}
            >
              <div
                className={cn(
                  "flex pb-2 justify-center bg-blue-50 rounded-lg overflow-hidden",
                  isMobile && "pb-0"
                )}
              >
                <span>{recipe.name}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {openRecipeCard && (
        <div className="w-full h-full">
          {!isMobile ? <ExpandRecipeCard
            recipeSelectedName={{ selectedName: selectRecipe, isNewRecipe: fromNewRecipes }}
            onClose={() => {
              setOpenRecipeCard(false)
              if (recipeExpanded) {
                recipeExpanded(false)
                setFromNewRecipes(false)
              }
            }}
            className={className?.expandedCard}
          /> :
          <ExpandRecipeCardMobile
            recipeSelectedName={{ selectedName: selectRecipe, isNewRecipe: fromNewRecipes }}
            onClose={() => {
              setOpenRecipeCard(false)
              if (recipeExpanded) {
                recipeExpanded(false)
                setFromNewRecipes(false)
              }
              expandForMobile && expandForMobile(false)
            }}
            expandForMobile={expandForMobile}
            className={className?.expandedCard}
          />}
        </div>
      )}

      {searchFor === "Random Dish Selector" && !openRecipeCard && (
        <div className={cn(isMobile && "flex flex-col")}>
          {currRecipe.map((recipe) => (
            <button
              type="button"
              onClick={() => {
                setOpenRecipeCard(!openRecipeCard)
                setSelectRecipe(recipe.name)
                if (recipeExpanded) {
                  recipeExpanded(true)
                }
              }}
              className=" bg-blue-100 rounded-xl w-full p-2"
            >
              <Gallery
                recipeType={recipe.name}
                className="rounded-xl h-36 my-4"
              />
              <div
                className={cn(
                  "flex pb-2 justify-center bg-blue-50 rounded-lg overflow-hidden",
                  isMobile && "pb-0"
                )}
              >
                <span>{recipe.name.replaceAll("_", " ")}</span>
              </div>
            </button>
          ))}
        </div>
      )}
      {searchFor === "Future Recipe Ideas" && !openRecipeCard && (
        <div className={cn(isMobile && "flex flex-col")}>
          {fullRecipes.map((recipe) => (
            <button
              type="button"
              onClick={() => {
                setOpenRecipeCard(!openRecipeCard)
                setSelectRecipe(recipe.name)
                if (recipeExpanded) {
                  recipeExpanded(true)
                  setFromNewRecipes(true)
                }
              }}
              className=" bg-blue-100 rounded-xl w-full p-2"
            >
              <Gallery
                recipeType={recipe.name}
                className="rounded-xl h-36 my-4"
              />
              <div
                className={cn(
                  "flex pb-2 justify-center bg-blue-50 rounded-lg overflow-hidden",
                  isMobile && "pb-0"
                )}
              >
                <span>{recipe.name.replaceAll("_", " ")}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
