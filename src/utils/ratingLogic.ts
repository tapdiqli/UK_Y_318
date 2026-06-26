export function calculateSaaSRating(index: number) {
  // Start at 10, decrease by 0.1 until 9.5
  const rawRating = 10 - (index * 0.1);
  const finalRating = Math.max(9.5, rawRating);
  
  // Stars logic: <=3 is 5 stars, <=7 is 4.5 stars, else 4 stars
  let stars = 4;
  if (index <= 3) {
    stars = 5;
  } else if (index <= 7) {
    stars = 4.5;
  }
  
  return {
    score: finalRating.toFixed(1),
    stars
  };
}
